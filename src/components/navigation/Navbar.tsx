import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu } from 'lucide-react';
import { BrandCrest } from '@/components/ui/BrandCrest';
import { MobileMenu } from '@/components/navigation/MobileMenu';
import { INSTITUTION } from '@/data/institution';
import { PRIMARY_NAVIGATION } from '@/data/navigation';

export function Navbar() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  const [scrolled, setScrolled] = useState(false);
  const [inCommunityStories, setInCommunityStories] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [pinnedDropdown, setPinnedDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const checkScrollAndSection = () => {
      setScrolled(window.scrollY > 36);
      const storiesEl = document.getElementById('community-stories');
      if (storiesEl) {
        const rect = storiesEl.getBoundingClientRect();
        const headerBottom = 72;
        setInCommunityStories(rect.top <= headerBottom && rect.bottom >= headerBottom);
      } else {
        setInCommunityStories(false);
      }
    };

    checkScrollAndSection();
    window.addEventListener('scroll', checkScrollAndSection, { passive: true });
    window.addEventListener('resize', checkScrollAndSection, { passive: true });
    const settleTimer = window.setTimeout(checkScrollAndSection, 250);

    return () => {
      window.removeEventListener('scroll', checkScrollAndSection);
      window.removeEventListener('resize', checkScrollAndSection);
      window.clearTimeout(settleTimer);
    };
  }, [pathname]);

  useEffect(() => {
    setOpenDropdown(null);
    setPinnedDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setPinnedDropdown(null);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
        setPinnedDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const handleCloseMobile = useCallback(() => setMobileOpen(false), []);

  const handleMouseEnter = (label: string) => {
    if (closeTimeoutRef.current) window.clearTimeout(closeTimeoutRef.current);
    setOpenDropdown(label);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenDropdown((current) => (current === pinnedDropdown ? current : null));
    }, 150);
  };

  const isTransparentMode = isHome && !scrolled && !openDropdown && !inCommunityStories;
  const isMaroonMode = inCommunityStories && !isTransparentMode;
  const isDarkTextMode = !isTransparentMode && !isMaroonMode;

  return (
    <>
      <header
        ref={navRef}
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
          isTransparentMode
            ? 'bg-gradient-to-b from-[#38282B]/75 via-[#38282B]/35 to-transparent text-[#FBF6EF]'
            : isMaroonMode
              ? 'bg-[#59212F]/97 backdrop-blur-md text-[#FBF6EF] shadow-[0_6px_30px_rgba(18,6,10,0.35)] border-b border-[#C7A66A]/35'
              : 'bg-[#FBF6EF]/97 backdrop-blur-md text-[#38282B] shadow-[0_6px_30px_rgba(56,40,43,0.08)] border-b border-[#E5D9C8]'
        }`}
      >
        {/* Main Navigation Row */}
        <div className="mx-auto flex h-16 sm:h-[4.5rem] max-w-[84rem] items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
          <Link to="/" className="group flex items-center gap-2.5 sm:gap-3 min-w-0">
            <BrandCrest size="sm" className="h-9 w-9 sm:h-11 sm:w-11 transition-transform duration-300 group-hover:scale-105" />
            <div className="min-w-0">
              <span
                className={`block truncate font-editorial text-base sm:text-xl font-semibold tracking-tight leading-none transition-colors ${
                  isDarkTextMode ? 'text-[#702C3B]' : 'text-[#FBF6EF]'
                }`}
              >
                {INSTITUTION.name}
              </span>
              <span
                className={`block truncate mt-1 text-[10px] font-medium uppercase tracking-[0.14em] sm:tracking-[0.18em] transition-colors ${
                  isDarkTextMode ? 'text-[#7F602A]' : 'text-[#C7A66A]'
                }`}
              >
                {INSTITUTION.locationShort}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main Navigation">
            {PRIMARY_NAVIGATION.map((group) => {
              if (group.path && !group.children) {
                const isActive = pathname === group.path;
                return (
                  <Link
                    key={group.label}
                    to={group.path}
                    className={`relative px-3 py-2 text-[13px] font-medium tracking-wide transition-colors group ${
                      !isDarkTextMode
                        ? isActive
                          ? 'text-[#C7A66A]'
                          : 'text-[#FBF6EF]/95 hover:text-[#C7A66A]'
                        : isActive
                          ? 'text-[#702C3B]'
                          : 'text-[#38282B] hover:text-[#702C3B]'
                    }`}
                  >
                    <span>{group.label}</span>
                    <span
                      className={`absolute inset-x-3 bottom-1 h-[1.5px] origin-left bg-[#C7A66A] transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </Link>
                );
              }

              const isGroupActive = group.children?.some((item) => item.path === pathname);
              const isOpen = openDropdown === group.label;

              return (
                <div
                  key={group.label}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(group.label)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() => {
                      if (pinnedDropdown === group.label) {
                        setPinnedDropdown(null);
                        setOpenDropdown(null);
                      } else {
                        setPinnedDropdown(group.label);
                        setOpenDropdown(group.label);
                      }
                    }}
                    className={`relative inline-flex items-center gap-1 px-3 py-2 text-[13px] font-medium tracking-wide transition-colors group ${
                      !isDarkTextMode
                        ? isGroupActive || isOpen
                          ? 'text-[#C7A66A]'
                          : 'text-[#FBF6EF]/95 hover:text-[#C7A66A]'
                        : isGroupActive || isOpen
                          ? 'text-[#702C3B]'
                          : 'text-[#38282B] hover:text-[#702C3B]'
                    }`}
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`absolute inset-x-3 bottom-1 h-[1.5px] origin-left bg-[#C7A66A] transition-transform duration-300 ${
                        isGroupActive || isOpen ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && group.children && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-0 top-full pt-2 w-72"
                      >
                        <div className="border border-[#E5D9C8] bg-[#FBF6EF] p-2 shadow-[0_20px_50px_rgba(56,40,43,0.16)]">
                          <div className="h-[2px] w-full bg-gradient-to-r from-[#702C3B] via-[#C7A66A] to-transparent mb-1.5" />
                          <ul className="space-y-0.5">
                            {group.children.map((item, idx) => {
                              const active = pathname === item.path;
                              return (
                                <motion.li
                                  key={item.path}
                                  initial={{ opacity: 0, x: -6 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ duration: 0.2, delay: idx * 0.03 }}
                                >
                                  <Link
                                    to={item.path}
                                    onClick={() => setOpenDropdown(null)}
                                    className={`block px-3.5 py-2.5 transition-colors ${
                                      active
                                        ? 'bg-[#702C3B] text-[#FBF6EF]'
                                        : 'text-[#38282B] hover:bg-[#F3ECE1] hover:text-[#702C3B]'
                                    }`}
                                  >
                                    <span className="block text-[13px] font-semibold">
                                      {item.label}
                                    </span>
                                    {item.description && (
                                      <span
                                        className={`mt-0.5 block text-[11px] leading-snug ${
                                          active ? 'text-[#FBF6EF]/80' : 'text-[#594549]'
                                        }`}
                                      >
                                        {item.description}
                                      </span>
                                    )}
                                  </Link>
                                </motion.li>
                              );
                            })}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              to="/apply-online/"
              className={`hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-300 ${
                !isDarkTextMode
                  ? 'bg-[#FBF6EF] text-[#59212F] hover:bg-[#C7A66A] hover:text-[#38282B]'
                  : 'bg-[#702C3B] text-[#FBF6EF] hover:bg-[#963F50]'
              }`}
            >
              <span>Apply Now</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className={`inline-flex h-11 w-11 items-center justify-center lg:hidden border transition-colors ${
                !isDarkTextMode
                  ? 'border-[#FBF6EF]/35 text-[#FBF6EF] hover:bg-[#FBF6EF]/15'
                  : 'border-[#702C3B]/25 text-[#702C3B] hover:bg-[#702C3B] hover:text-[#FBF6EF]'
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={handleCloseMobile} />
    </>
  );
}
