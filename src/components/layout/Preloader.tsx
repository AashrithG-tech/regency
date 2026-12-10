import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandCrest } from '@/components/ui/BrandCrest';
import { INSTITUTION } from '@/data/institution';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface PreloaderProps {
  onComplete: () => void;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Preloader({ onComplete }: PreloaderProps) {
  const reducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0.2);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const isPreviewMode = import.meta.env.DEV && params.get('previewLoader') === '1';

    let cancelled = false;
    let closeTimer: number | undefined;

    const minDisplayMs = reducedMotion ? 350 : isPreviewMode ? 2400 : 1450;
    const startTime = performance.now();

    const waitForDomAndFonts = async () => {
      if (document.readyState !== 'complete') {
        await new Promise<void>((resolve) => {
          const handler = () => {
            window.removeEventListener('load', handler);
            resolve();
          };
          window.addEventListener('load', handler);
          // Safety cap so slow external resources never block readiness
          window.setTimeout(resolve, 1000);
        });
      }
      if (!cancelled) setProgress(0.65);

      if ('fonts' in document) {
        await Promise.race([
          document.fonts.ready,
          new Promise<void>((resolve) => window.setTimeout(resolve, 800)),
        ]);
      }
      if (!cancelled) setProgress(1);

      const elapsed = performance.now() - startTime;
      const remaining = Math.max(0, minDisplayMs - elapsed);

      closeTimer = window.setTimeout(() => {
        if (cancelled) return;
        setIsVisible(false);
        // Notify parent slightly after curtain exit starts so hero reveals seamlessly
        window.setTimeout(() => {
          if (!cancelled) onComplete();
        }, reducedMotion ? 150 : 520);
      }, remaining);
    };

    waitForDomAndFonts();

    return () => {
      cancelled = true;
      if (closeTimer) window.clearTimeout(closeTimer);
    };
  }, [onComplete, reducedMotion]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="regency-preloader"
          role="status"
          aria-live="polite"
          aria-label="Loading The Regency PU College"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={
            reducedMotion
              ? { opacity: 0, transition: { duration: 0.25 } }
              : {
                  clipPath: 'inset(0% 0% 100% 0%)',
                  transition: { duration: 0.78, ease: EDITORIAL_EASE },
                }
          }
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#702C3B] text-[#FBF6EF] px-6 overflow-hidden"
        >
          {/* Subtle architectural institutional linework */}
          <div
            className="pointer-events-none absolute inset-4 sm:inset-8 border border-[#C7A66A]/20"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,rgba(199,166,106,0.22)_0%,transparent_65%)]"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-center text-center max-w-2xl">
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            >
              <BrandCrest size="lg" className="ring-2 ring-[#C7A66A]/75 shadow-xl" />
            </motion.div>

            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15, ease: EDITORIAL_EASE }}
              className="mt-6 flex items-center gap-3"
            >
              <span className="h-[1px] w-8 bg-[#C7A66A]" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#C7A66A]">
                {INSTITUTION.locationShort}
              </span>
              <span className="h-[1px] w-8 bg-[#C7A66A]" aria-hidden="true" />
            </motion.div>

            <div className="mt-4 overflow-hidden">
              <motion.h1
                initial={reducedMotion ? { opacity: 1 } : { y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.72, delay: 0.25, ease: EDITORIAL_EASE }}
                className="font-editorial text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#FBF6EF]"
              >
                Welcome to Regency PU College
              </motion.h1>
            </div>

            <motion.p
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-4 text-xs sm:text-sm uppercase tracking-[0.28em] text-[#FBF6EF]/80"
            >
              Loading...
            </motion.p>

            {/* Thin Antique Gold application readiness progress line */}
            <div
              className="mt-6 h-[2px] w-48 sm:w-64 overflow-hidden bg-[#FBF6EF]/15"
              aria-hidden="true"
            >
              <motion.div
                className="h-full origin-left bg-[#C7A66A]"
                initial={{ scaleX: 0.12 }}
                animate={{ scaleX: progress }}
                transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
              />
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.75 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="absolute bottom-8 text-[11px] tracking-[0.2em] uppercase text-[#C7A66A]"
          >
            {INSTITUTION.motto}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
