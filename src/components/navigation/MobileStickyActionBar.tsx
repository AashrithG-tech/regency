import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FileEdit, MessageSquare, Phone } from 'lucide-react';
import { INSTITUTION } from '@/data/institution';

/**
 * Tasteful mobile-only sticky bottom action bar (Call Us | Enquire | Apply Now).
 * Automatically hides when:
 * - inside /apply-online/ or /contact-us/ (so form controls/submit buttons are unobstructed)
 * - any modal/dialog is open
 * - an input/textarea/select is focused (keyboard open)
 * - the page footer is visible in the viewport
 */
export function MobileStickyActionBar() {
  const { pathname } = useLocation();
  const [hiddenByContext, setHiddenByContext] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  const isFormPage =
    pathname.startsWith('/apply-online') ||
    pathname.startsWith('/contact-us') ||
    pathname.startsWith('/career');

  useEffect(() => {
    const checkState = () => {
      const hasDialog = Boolean(document.querySelector('[role="dialog"]'));
      const activeTag = document.activeElement?.tagName;
      const inputFocused = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT';
      setHiddenByContext(hasDialog || inputFocused);
    };

    const observer = new MutationObserver(checkState);
    observer.observe(document.body, { childList: true, subtree: true });

    window.addEventListener('focusin', checkState);
    window.addEventListener('focusout', checkState);
    checkState();

    return () => {
      observer.disconnect();
      window.removeEventListener('focusin', checkState);
      window.removeEventListener('focusout', checkState);
    };
  }, []);

  useEffect(() => {
    const checkFooter = () => {
      const footer = document.querySelector('footer');
      if (!footer) return;
      const rect = footer.getBoundingClientRect();
      setFooterVisible(rect.top <= window.innerHeight - 12);
    };

    const footer = document.querySelector('footer');
    let io: IntersectionObserver | null = null;
    if (footer) {
      io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry) setFooterVisible(entry.isIntersecting);
        },
        { threshold: 0 },
      );
      io.observe(footer);
    }

    window.addEventListener('scroll', checkFooter, { passive: true });
    window.addEventListener('resize', checkFooter, { passive: true });
    checkFooter();

    return () => {
      io?.disconnect();
      window.removeEventListener('scroll', checkFooter);
      window.removeEventListener('resize', checkFooter);
    };
  }, [pathname]);

  if (isFormPage || hiddenByContext || footerVisible) {
    return null;
  }

  return (
    <nav
      aria-label="Mobile Quick Actions"
      className="fixed inset-x-0 bottom-0 z-30 md:hidden border-t border-[#C7A66A]/40 bg-[#FBF6EF]/98 backdrop-blur-md shadow-[0_-8px_30px_rgba(56,40,43,0.12)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-3 divide-x divide-[#E5D9C8]">
        <a
          href={`tel:${INSTITUTION.contact.primaryMobileRaw}`}
          className="flex min-h-[54px] flex-col items-center justify-center gap-1 px-2 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#38282B] active:bg-[#F3ECE1] transition-colors"
        >
          <Phone className="h-4 w-4 text-[#702C3B]" aria-hidden="true" />
          <span>Call Us</span>
        </a>

        <Link
          to="/contact-us/"
          className="flex min-h-[54px] flex-col items-center justify-center gap-1 px-2 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#38282B] active:bg-[#F3ECE1] transition-colors"
        >
          <MessageSquare className="h-4 w-4 text-[#702C3B]" aria-hidden="true" />
          <span>Enquire</span>
        </Link>

        <Link
          to="/apply-online/"
          className="flex min-h-[54px] flex-col items-center justify-center gap-1 bg-[#702C3B] px-2 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#FBF6EF] active:bg-[#963F50] transition-colors"
        >
          <FileEdit className="h-4 w-4 text-[#C7A66A]" aria-hidden="true" />
          <span>Apply Now</span>
        </Link>
      </div>
    </nav>
  );
}
