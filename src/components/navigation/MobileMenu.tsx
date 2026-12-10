import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Mail, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { BrandCrest } from '@/components/ui/BrandCrest';
import { INSTITUTION } from '@/data/institution';
import { PRIMARY_NAVIGATION } from '@/data/navigation';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const { pathname } = useLocation();
  const [expandedGroup, setExpandedGroup] = useState<string | null>('Academics');

  useEffect(() => {
    onClose();
  }, [pathname, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 lg:hidden bg-[#38282B]/70 backdrop-blur-xs"
          aria-modal="true"
          role="dialog"
          aria-label="Mobile Navigation"
        >
          <motion.nav
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="ml-auto flex h-full w-full max-w-md flex-col bg-[#FBF6EF] text-[#38282B] shadow-2xl overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E5D9C8] px-6 py-4">
              <Link to="/" onClick={onClose} className="flex items-center gap-3">
                <BrandCrest size="sm" />
                <div>
                  <span className="block font-editorial text-lg font-semibold text-[#702C3B] leading-none">
                    {INSTITUTION.name}
                  </span>
                  <span className="block mt-1 text-[10px] uppercase tracking-[0.16em] text-[#7F602A]">
                    Vidyaranyapura
                  </span>
                </div>
              </Link>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#702C3B]/20 text-[#702C3B] hover:bg-[#702C3B] hover:text-[#FBF6EF] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Announcement strip */}
            <div className="bg-[#702C3B] px-6 py-2.5 text-xs font-medium tracking-wide text-[#FBF6EF]">
              {INSTITUTION.admissionBanner}
            </div>

            {/* Links */}
            <div className="flex-1 divide-y divide-[#E5D9C8]/80 px-6 py-4">
              {PRIMARY_NAVIGATION.map((group) => {
                if (group.path && !group.children) {
                  const active = pathname === group.path;
                  return (
                    <div key={group.label} className="py-1">
                      <Link
                        to={group.path}
                        onClick={onClose}
                        className={`flex min-h-[48px] items-center justify-between font-editorial text-2xl font-medium transition-colors ${
                          active ? 'text-[#702C3B]' : 'text-[#38282B] hover:text-[#702C3B]'
                        }`}
                      >
                        <span>{group.label}</span>
                        {active && <span className="h-1.5 w-1.5 rounded-full bg-[#C7A66A]" />}
                      </Link>
                    </div>
                  );
                }

                const isExpanded = expandedGroup === group.label;
                return (
                  <div key={group.label} className="py-1">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => setExpandedGroup(isExpanded ? null : group.label)}
                      className="flex min-h-[48px] w-full items-center justify-between text-left font-editorial text-2xl font-medium text-[#38282B]"
                    >
                      <span>{group.label}</span>
                      <ChevronDown
                        className={`h-5 w-5 text-[#702C3B] transition-transform duration-300 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && group.children && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden pl-3 pb-3 space-y-1"
                        >
                          {group.children.map((item) => {
                            const active = pathname === item.path;
                            return (
                              <li key={item.path}>
                                <Link
                                  to={item.path}
                                  onClick={onClose}
                                  className={`block border-l-2 py-2 pl-3 text-sm font-medium transition-colors ${
                                    active
                                      ? 'border-[#702C3B] text-[#702C3B]'
                                      : 'border-[#E5D9C8] text-[#594549] hover:border-[#C7A66A] hover:text-[#702C3B]'
                                  }`}
                                >
                                  {item.label}
                                </Link>
                              </li>
                            );
                          })}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Footer actions */}
            <div className="border-t border-[#E5D9C8] bg-[#F3ECE1] px-6 py-6 space-y-4">
              <Link
                to="/apply-online/"
                onClick={onClose}
                className="flex min-h-[48px] w-full items-center justify-center bg-[#702C3B] px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#FBF6EF] hover:bg-[#963F50] transition-colors"
              >
                Apply Now — {INSTITUTION.academicYear}
              </Link>
              <div className="space-y-2 text-xs text-[#594549]">
                <a
                  href={`tel:${INSTITUTION.contact.primaryMobileRaw}`}
                  className="flex items-center gap-2 hover:text-[#702C3B]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#702C3B]" />
                  <span>
                    {INSTITUTION.contact.landlineHeaderAndContact} / {INSTITUTION.contact.primaryMobile}
                  </span>
                </a>
                <a
                  href={`mailto:${INSTITUTION.contact.email}`}
                  className="flex items-center gap-2 hover:text-[#702C3B]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#702C3B]" />
                  <span>{INSTITUTION.contact.email}</span>
                </a>
              </div>
            </div>
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
