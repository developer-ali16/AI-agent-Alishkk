import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

interface NavbarProps {
  isDark: boolean;
  onToggleDark: () => void;
}

export function Navbar({ isDark, onToggleDark }: NavbarProps) {
  const [activeId, setActiveId] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/92 backdrop-blur-md border-b border-[#E4E6EA] dark:bg-[#0B0F14]/92 dark:border-[#252D38]'
          : 'bg-white/78 backdrop-blur-sm border-b border-[#E4E6EA]/60 dark:bg-[#0B0F14]/78 dark:border-[#252D38]/70'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Brand Wordmark */}
        <a
          href="#home"
          onClick={() => handleNavClick('home')}
          className="whitespace-nowrap shrink-0 font-[family-name:var(--font-display)] text-base font-bold tracking-tight text-[#14171A] dark:text-[#F0F3F7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4584B6] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B0F14] rounded-sm"
          aria-label="Ali Shaikh — Home"
        >
          <span>ALI</span>
          <span className="text-[#4584B6] dark:text-[#6BA5D4]">.</span>
          <span>SHAIKH</span>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 text-[13px] font-medium text-[#646464] dark:text-[#A0AAB6]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className={`relative whitespace-nowrap shrink-0 py-1.5 transition-colors hover:text-[#14171A] dark:hover:text-[#F0F3F7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4584B6] rounded-sm ${
                  isActive
                    ? 'text-[#14171A] dark:text-[#F0F3F7]'
                    : 'text-[#646464] dark:text-[#A0AAB6]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#4584B6] dark:bg-[#FFDE57]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Dark Mode Toggle + Availability */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleDark}
            aria-pressed={isDark}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-[#E4E6EA] bg-white px-2.5 text-xs font-medium text-[#14171A] transition-colors hover:border-[#4584B6] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4584B6] dark:border-[#252D38] dark:bg-[#11161D] dark:text-[#F0F3F7] dark:hover:border-[#FFDE57]"
          >
            {isDark ? (
              <Sun className="h-3.5 w-3.5 text-[#FFDE57]" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-[#4584B6]" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">Dark</span>
            <span
              className={`font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase ${
                isDark ? 'text-[#FFDE57]' : 'text-[#646464]'
              }`}
            >
              {isDark ? 'On' : 'Off'}
            </span>
          </button>

          <a
            href="#contact"
            onClick={() => handleNavClick('contact')}
            className="hidden sm:inline-flex h-9 items-center gap-2 whitespace-nowrap shrink-0 rounded-md border border-[#E4E6EA] bg-white px-3 text-xs font-medium text-[#14171A] transition-colors hover:border-[#4584B6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4584B6] dark:border-[#252D38] dark:bg-[#11161D] dark:text-[#F0F3F7] dark:hover:border-[#6BA5D4]"
          >
            <span
              className="h-2 w-2 rounded-[2px] bg-[#FFDE57] border border-[#14171A]/15"
              aria-hidden="true"
            />
            {PROFILE.availability}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E4E6EA] bg-white text-[#14171A] transition-colors hover:bg-[#F7F8FA] lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4584B6] dark:border-[#252D38] dark:bg-[#11161D] dark:text-[#F0F3F7] dark:hover:bg-[#1A222C]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-[#E4E6EA] bg-white lg:hidden dark:border-[#252D38] dark:bg-[#11161D]"
          >
            <div className="mx-auto flex max-w-6xl flex-col px-5 py-4 sm:px-8">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex min-h-[44px] items-center justify-between border-b border-[#E4E6EA]/70 py-2.5 text-sm font-medium transition-colors last:border-b-0 dark:border-[#252D38] ${
                      isActive
                        ? 'text-[#4584B6] dark:text-[#FFDE57]'
                        : 'text-[#14171A] hover:text-[#4584B6] dark:text-[#F0F3F7] dark:hover:text-[#6BA5D4]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-4 rounded-[1px] bg-[#FFDE57]" aria-hidden="true" />
                    )}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={() => handleNavClick('contact')}
                className="mt-4 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#4584B6] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#386E9A]"
              >
                <span className="h-2 w-2 rounded-[2px] bg-[#FFDE57]" aria-hidden="true" />
                {PROFILE.availability}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
