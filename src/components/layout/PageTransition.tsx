import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function PageTransition({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();
  const { lenis } = useSmoothScroll();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (hash) {
      let attempts = 0;
      const scrollToTarget = () => {
        const target = document.querySelector(hash);
        if (target) {
          target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
          return;
        }
        attempts += 1;
        if (attempts < 12) {
          window.setTimeout(scrollToTarget, 80);
        }
      };
      scrollToTarget();
      return;
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }

    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    return () => window.clearTimeout(timer);
  }, [pathname, hash, lenis, reducedMotion]);

  if (reducedMotion) {
    return <main id="main-content">{children}</main>;
  }

  return (
    <motion.main
      id="main-content"
      key={pathname}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.main>
  );
}
