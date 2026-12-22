import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Command, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  onOpenPalette: () => void;
}

export function Navbar({ activeSection, onOpenPalette }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/[0.07] bg-[#050507]/75 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Brand */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.12] bg-[#0C0E14] font-display text-xs font-bold tracking-wider text-[#F4F4F6] transition-all duration-300 group-hover:border-[#00F0FF]/50 group-hover:shadow-[0_0_16px_-4px_rgba(0,240,255,0.55)]">
            {PROFILE.initials}
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight text-[#F4F4F6] sm:inline">
            Gaurav Jaiswal
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors ${
                  isActive ? 'text-[#F4F4F6]' : 'text-[#8A8F98] hover:text-[#F4F4F6]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-lg border border-white/[0.09] bg-white/[0.055]"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Controls: System Status + Command Palette */}
        <div className="flex items-center gap-2.5">
          <div className="hidden items-center gap-2 rounded-full border border-[#00F0FF]/20 bg-[#00F0FF]/[0.05] px-3 py-1 font-mono text-[10.5px] tracking-wider text-[#00F0FF] lg:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00F0FF] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00F0FF]" />
            </span>
            SYSTEM STATUS: AVAILABLE
          </div>

          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="hidden items-center gap-1.5 rounded-lg border border-white/[0.09] bg-[#0C0E14]/80 px-2.5 py-1.5 font-mono text-[11px] text-[#8A8F98] transition-colors hover:border-[#7B61FF]/45 hover:text-[#F4F4F6] sm:flex"
          >
            <Command className="h-3.5 w-3.5" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.1] bg-[#0C0E14]/80 text-[#F4F4F6] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-b border-white/[0.08] bg-[#050507]/95 backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
              <div className="mb-2 flex items-center gap-2 rounded-full border border-[#00F0FF]/20 bg-[#00F0FF]/[0.05] px-3 py-1.5 font-mono text-[10.5px] tracking-wider text-[#00F0FF] w-fit">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00F0FF] animate-pulse" />
                SYSTEM STATUS: AVAILABLE
              </div>
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={handleNavClick}
                    className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-white/[0.06] text-[#00F0FF]'
                        : 'text-[#8A8F98] hover:bg-white/[0.04] hover:text-[#F4F4F6]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPalette();
                }}
                className="mt-2 flex items-center justify-center gap-2 rounded-lg border border-[#7B61FF]/35 bg-[#7B61FF]/10 px-3 py-2.5 font-mono text-xs text-[#F4F4F6]"
              >
                <Command className="h-3.5 w-3.5 text-[#7B61FF]" />
                Quick Command Palette
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
