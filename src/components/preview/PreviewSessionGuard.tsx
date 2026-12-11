import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Clock, ShieldAlert, X } from 'lucide-react';

interface SessionApiResponse {
  previewMode: boolean;
  valid: boolean;
  expired?: boolean;
  isDeveloper?: boolean;
  serverNow?: number;
  firstActivatedAt?: number | null;
  expiresAt?: number;
  remainingMs?: number;
}

interface WarningNotice {
  id: '10m' | '5m' | '1m';
  message: string;
}

function formatCountdown(ms: number): string {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function stopAllActiveMedia() {
  if (typeof document === 'undefined') return;
  document.querySelectorAll('video, audio').forEach((el) => {
    try {
      (el as HTMLMediaElement).pause();
    } catch {
      // Ignore media errors during teardown
    }
  });
  window.dispatchEvent(new CustomEvent('regency:preview-expired'));
}

export function PreviewSessionGuard({ children }: { children: ReactNode }) {
  const [state, setState] = useState<'idle' | 'active' | 'locked'>('idle');
  const [previewMode, setPreviewMode] = useState(false);
  const [isDeveloper, setIsDeveloper] = useState(false);
  const [remainingMs, setRemainingMs] = useState<number>(0);
  const [warning, setWarning] = useState<WarningNotice | null>(null);

  const expiresAtRef = useRef<number | null>(null);
  const serverClockOffsetRef = useRef<number>(0);
  const seenWarningsRef = useRef<Set<'10m' | '5m' | '1m'>>(new Set());
  const warningTimerRef = useRef<number | null>(null);
  const lockingRef = useRef(false);

  const triggerLockdown = useCallback(() => {
    if (lockingRef.current) return;
    lockingRef.current = true;
    stopAllActiveMedia();
    setState('locked');
    window.location.replace('/preview-expired');
  }, []);

  const pushWarning = useCallback((id: '10m' | '5m' | '1m', message: string) => {
    if (seenWarningsRef.current.has(id)) return;
    seenWarningsRef.current.add(id);
    setWarning({ id, message });
    if (warningTimerRef.current) window.clearTimeout(warningTimerRef.current);
    warningTimerRef.current = window.setTimeout(() => {
      setWarning(null);
    }, 8500);
  }, []);

  const syncWithServer = useCallback(async () => {
    if (lockingRef.current) return;
    try {
      const res = await fetch('/api/review/session', {
        method: 'GET',
        cache: 'no-store',
        credentials: 'same-origin',
      });

      // Handle explicit unauthenticated/expired responses
      if (res.status === 401 || res.status === 403) {
        triggerLockdown();
        return;
      }

      const data = (await res.json()) as SessionApiResponse;

      if (!data.previewMode) {
        setPreviewMode(false);
        setState('active');
        return;
      }

      setPreviewMode(true);

      // Defensively remove any service workers during client preview mode
      if ('serviceWorker' in navigator) {
        void navigator.serviceWorker.getRegistrations().then((regs) => {
          regs.forEach((reg) => void reg.unregister());
        });
      }

      if (!data.valid || !data.expiresAt) {
        if (res.status === 503) return;
        triggerLockdown();
        return;
      }

      const now = Date.now();
      const serverNow = typeof data.serverNow === 'number' ? data.serverNow : now;
      serverClockOffsetRef.current = serverNow - now;
      expiresAtRef.current = data.expiresAt;
      setIsDeveloper(Boolean(data.isDeveloper));

      const leftMs = Math.max(0, data.expiresAt - serverNow);
      setRemainingMs(leftMs);

      if (leftMs <= 0) {
        triggerLockdown();
        return;
      }

      setState('active');
    } catch {
      // Transient network drops should not abruptly kick user mid-review unless local expiry passed
      if (expiresAtRef.current !== null) {
        const estimatedNow = Date.now() + serverClockOffsetRef.current;
        if (estimatedNow >= expiresAtRef.current) {
          triggerLockdown();
        }
      }
    }
  }, [triggerLockdown]);

  // Initial validation + periodic server re-validation + tab visibility sync
  useEffect(() => {
    void syncWithServer();

    const syncInterval = window.setInterval(() => {
      void syncWithServer();
    }, 20000);

    const onVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        void syncWithServer();
      }
    };

    window.addEventListener('visibilitychange', onVisibilityOrFocus);
    window.addEventListener('focus', onVisibilityOrFocus);

    return () => {
      window.clearInterval(syncInterval);
      window.removeEventListener('visibilitychange', onVisibilityOrFocus);
      window.removeEventListener('focus', onVisibilityOrFocus);
    };
  }, [syncWithServer]);

  // 1-second local countdown synchronized against server clock offset
  useEffect(() => {
    if (!previewMode || state !== 'active') return;

    const tick = window.setInterval(() => {
      const exp = expiresAtRef.current;
      if (exp === null) return;

      const authoritativeNow = Date.now() + serverClockOffsetRef.current;
      const leftMs = Math.max(0, exp - authoritativeNow);
      setRemainingMs(leftMs);

      if (!isDeveloper && leftMs > 0) {
        const leftSec = Math.ceil(leftMs / 1000);
        if (leftSec <= 60) {
          pushWarning('1m', 'Your exclusive website preview will expire in 1 minute.');
        } else if (leftSec <= 300) {
          pushWarning('5m', 'Your exclusive website preview will expire in 5 minutes.');
        } else if (leftSec <= 600) {
          pushWarning('10m', 'Your exclusive website preview will expire in 10 minutes.');
        }
      }

      if (leftMs <= 0) {
        void syncWithServer();
      }
    }, 1000);

    return () => window.clearInterval(tick);
  }, [previewMode, state, isDeveloper, pushWarning, syncWithServer]);

  useEffect(() => {
    return () => {
      if (warningTimerRef.current) window.clearTimeout(warningTimerRef.current);
    };
  }, []);

  // If expired/locked, unmount protected website DOM immediately while redirecting
  if (state === 'locked') {
    return (
      <div className="min-h-screen bg-[#29171D] text-[#FBF6EF] flex items-center justify-center p-6 text-center">
        <p className="text-sm tracking-wide">Your preview session has expired. Redirecting&hellip;</p>
      </div>
    );
  }

  return (
    <>
      {children}

      {previewMode && state === 'active' && (
        <div className="fixed bottom-[4.6rem] right-3 md:bottom-5 md:right-5 z-[60] flex flex-col items-end gap-2 pointer-events-none">
          {/* Subtle Expiration Warning Toast */}
          {warning && (
            <div
              role="status"
              aria-live="polite"
              className="pointer-events-auto flex items-start gap-2.5 max-w-[290px] sm:max-w-xs border border-[#C7A66A]/65 bg-[#211619]/95 backdrop-blur-md px-3.5 py-2.5 text-xs leading-relaxed text-[#FBF6EF] shadow-xl rounded-lg"
            >
              <ShieldAlert className="h-4 w-4 text-[#C7A66A] shrink-0 mt-0.5" aria-hidden="true" />
              <span className="flex-1">{warning.message}</span>
              <button
                type="button"
                onClick={() => setWarning(null)}
                aria-label="Dismiss expiration notice"
                className="text-[#C7A66A]/80 hover:text-[#FBF6EF] p-0.5 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {/* Discreet Live Server-Synced Countdown Pill */}
          <div
            aria-label={
              isDeveloper
                ? 'LUCID Developer Preview Active'
                : `Client Preview · ${formatCountdown(remainingMs)} remaining`
            }
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[#C7A66A]/55 bg-[#29171D]/92 backdrop-blur-md px-3.5 py-1.5 text-[11px] sm:text-xs font-medium tracking-wide text-[#FBF6EF] shadow-[0_10px_30px_rgba(0,0,0,0.32)]"
          >
            <Clock className="h-3.5 w-3.5 text-[#C7A66A] shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">
              {isDeveloper
                ? `LUCID Dev Preview · ${formatCountdown(remainingMs)}`
                : `Client Preview · ${formatCountdown(remainingMs)} remaining`}
            </span>
          </div>
        </div>
      )}
    </>
  );
}
