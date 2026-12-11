import './gate.css';

interface ReviewStatusResponse {
  previewMode: boolean;
  state: 'ready' | 'active' | 'expired' | 'revoked' | 'invalid' | 'production' | 'service_unavailable' | 'rate_limited';
  durationSeconds?: number;
  remainingMs?: number;
  error?: string;
}

const CLOCK_ICON_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;
const LOCK_ICON_SVG = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`;
const ARROW_ICON_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;

function formatDurationMinutes(durationSeconds = 3600): string {
  const mins = Math.round(durationSeconds / 60);
  if (durationSeconds < 120 && durationSeconds % 60 !== 0) {
    return `${durationSeconds} seconds`;
  }
  return mins === 1 ? '1 minute' : `${mins} minutes`;
}

function formatRemaining(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getReviewTokenFromPath(): string | null {
  const match = /^\/review\/([A-Za-z0-9_-]{8,128})\/?$/.exec(window.location.pathname);
  return match ? match[1] : null;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderShell(cardHtml: string, includeFooter = true) {
  const root = document.getElementById('gate-root');
  if (!root) return;
  root.innerHTML = `
    <div class="gate-grid" aria-hidden="true"></div>
    <section class="gate-card">
      <div class="gate-corner gate-corner--tl" aria-hidden="true"></div>
      <div class="gate-corner gate-corner--br" aria-hidden="true"></div>
      <div class="gate-logo-wrap">
        <img class="gate-logo" src="/images/branding/regency-logo.jpg" alt="The Regency PU College Official Crest" />
      </div>
      ${cardHtml}
    </section>
    ${includeFooter ? '<footer class="gate-footer">Designed &amp; Developed by LUCID</footer>' : ''}
  `;
}

function renderLoadingScreen() {
  renderShell(
    `
      <p class="gate-eyebrow">The Regency PU College</p>
      <h1 class="gate-title">Verifying Preview</h1>
      <div class="gate-rule" aria-hidden="true"></div>
      <p class="gate-copy">Checking your secure client design review access&hellip;</p>
    `,
    false,
  );
}

function renderExpiredScreen() {
  document.title = 'Preview Access Expired | The Regency PU College';
  renderShell(
    `
      <div class="gate-lock-badge">${LOCK_ICON_SVG}</div>
      <p class="gate-eyebrow">The Regency PU College</p>
      <h1 class="gate-title">Preview Access Expired</h1>
      <div class="gate-rule" aria-hidden="true"></div>
      <p class="gate-copy">
        Thank you for taking the time to explore the redesigned Regency PU College website.
      </p>
      <p class="gate-copy">
        Your complimentary 60-minute review session has now concluded.
      </p>
      <p class="gate-copy">
        This website is currently in its client review stage and has not yet been formally handed over.
      </p>
      <p class="gate-copy">
        For additional review access, please contact the development team.
      </p>
    `,
    true,
  );
}

function renderUnavailableScreen(message: string) {
  document.title = 'Preview Unavailable | The Regency PU College';
  renderShell(
    `
      <div class="gate-lock-badge">${LOCK_ICON_SVG}</div>
      <p class="gate-eyebrow">The Regency PU College</p>
      <h1 class="gate-title">Preview Verification Unavailable</h1>
      <div class="gate-rule" aria-hidden="true"></div>
      <p class="gate-copy">${escapeHtml(message)}</p>
    `,
    true,
  );
}

function renderActivationScreen(token: string, info: ReviewStatusResponse) {
  document.title = 'Exclusive Website Preview | The Regency PU College';
  const durationLabel = formatDurationMinutes(info.durationSeconds ?? 3600);
  const alreadyActive = info.state === 'active' && typeof info.remainingMs === 'number';
  const statusLine = alreadyActive
    ? `${CLOCK_ICON_SVG} <span>Session Active &middot; ${formatRemaining(info.remainingMs ?? 0)} remaining</span>`
    : `${CLOCK_ICON_SVG} <span>${durationLabel} review access window</span>`;

  renderShell(
    `
      <p class="gate-eyebrow">The Regency PU College</p>
      <h1 class="gate-title">Exclusive Website Preview</h1>
      <div class="gate-rule" aria-hidden="true"></div>
      <p class="gate-copy">
        You have been invited to explore the redesigned Regency PU College website as part of the official design review process.
      </p>
      <p class="gate-copy">
        This preview is available for ${escapeHtml(durationLabel)} from the moment you begin your review.
      </p>
      <div class="gate-status-badge">${statusLine}</div>
      <button type="button" id="begin-preview-btn" class="gate-btn">
        <span>Begin Website Preview</span>
        ${ARROW_ICON_SVG}
      </button>
      <p id="gate-error-msg" class="gate-error" role="alert" hidden></p>
    `,
    false,
  );

  const btn = document.getElementById('begin-preview-btn') as HTMLButtonElement | null;
  const errEl = document.getElementById('gate-error-msg') as HTMLParagraphElement | null;

  btn?.addEventListener('click', async () => {
    if (!btn) return;
    btn.disabled = true;
    btn.innerHTML = '<span>Opening Website Preview&hellip;</span>';
    if (errEl) errEl.hidden = true;

    try {
      const res = await fetch('/api/review/activate', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        state?: string;
        redirectTo?: string;
        error?: string;
      };

      if (res.ok && data.ok) {
        // Strip raw token from browser address bar & history immediately
        window.location.replace(data.redirectTo || '/');
        return;
      }

      if (data.state === 'expired' || data.state === 'revoked' || data.state === 'invalid') {
        window.history.replaceState(null, '', '/preview-expired');
        renderExpiredScreen();
        return;
      }

      btn.disabled = false;
      btn.innerHTML = `<span>Begin Website Preview</span>${ARROW_ICON_SVG}`;
      if (errEl) {
        errEl.textContent = data.error || 'Unable to start preview session.';
        errEl.hidden = false;
      }
    } catch {
      btn.disabled = false;
      btn.innerHTML = `<span>Begin Website Preview</span>${ARROW_ICON_SVG}`;
      if (errEl) {
        errEl.textContent = 'Network error verifying preview link. Please try again.';
        errEl.hidden = false;
      }
    }
  });
}

async function initGate() {
  const token = getReviewTokenFromPath();
  if (!token) {
    renderExpiredScreen();
    return;
  }

  renderLoadingScreen();

  try {
    const res = await fetch(`/api/review/status?token=${encodeURIComponent(token)}`, {
      method: 'GET',
      cache: 'no-store',
      credentials: 'same-origin',
    });

    const data = (await res.json()) as ReviewStatusResponse;

    if (!data.previewMode || data.state === 'production') {
      window.location.replace('/');
      return;
    }

    if (res.status === 503 || data.state === 'service_unavailable') {
      renderUnavailableScreen(
        data.error || 'Preview validation service is temporarily unavailable.',
      );
      return;
    }

    if (res.status === 429 || data.state === 'rate_limited') {
      renderUnavailableScreen(
        data.error || 'Too many requests. Please wait a minute and try again.',
      );
      return;
    }

    if (data.state === 'ready' || data.state === 'active') {
      renderActivationScreen(token, data);
      return;
    }

    window.history.replaceState(null, '', '/preview-expired');
    renderExpiredScreen();
  } catch {
    renderUnavailableScreen('Unable to connect to preview verification service.');
  }
}

void initGate();
