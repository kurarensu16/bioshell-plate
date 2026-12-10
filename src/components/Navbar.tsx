import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FACEBOOK_URL, NAV_LINKS } from '../data/studyData';
import { FacebookGlyph } from './BotanicalIcons';
import { EDITORIAL_EASE } from './MotionPrimitives';

export const Navbar: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-500 ${
        scrolled || mobileOpen
          ? 'bg-cream/95 backdrop-blur-md border-b border-rule/80'
          : 'bg-cream-warm/95 border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-10 lg:px-12">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-4 lg:gap-6">
          {/* Logo */}
          <a
            href="#home"
            onClick={() => setMobileOpen(false)}
            className="group flex shrink-0 items-center focus:outline-none"
            aria-label="BioShell Plate Home"
          >
            <img
              src="/images/logo-transparent.png"
              alt="BioShell Plate — Eco on Every Plate"
              className="h-11 sm:h-14 w-auto object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </a>

          {/* Desktop Editorial Navigation (lg+ prevents mid-size tablet cramping) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-10 border-b border-rule/70 pb-2.5 pt-2"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setActiveId(link.id)}
                  className={`relative whitespace-nowrap text-[13.5px] xl:text-sm tracking-[0.03em] transition-colors duration-300 ${
                    isActive ? 'text-olive font-medium' : 'text-olive-muted hover:text-olive'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                      className="absolute -bottom-[11px] left-0 right-0 h-[1.5px] bg-olive"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Follow Us pill visible on sm+ tablets & desktop */}
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden sm:inline-flex shrink-0 items-center gap-2.5 rounded-full bg-olive px-4 lg:px-5 py-2 lg:py-2.5 text-[12.5px] lg:text-[13px] font-medium tracking-[0.02em] text-cream-light transition-all duration-300 hover:bg-olive-dark"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cream-light text-olive transition-transform duration-300 group-hover:scale-105">
                <FacebookGlyph className="h-3 w-3" />
              </span>
              <span>Follow Us</span>
            </a>

            {/* Mobile & Tablet Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-rule text-olive transition-colors hover:bg-cream-light active:scale-95"
            >
              <div className="flex flex-col gap-1.5">
                <span
                  className={`h-[1.5px] w-4 bg-olive transition-transform duration-300 ${
                    mobileOpen ? 'translate-y-[3.5px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`h-[1.5px] w-4 bg-olive transition-transform duration-300 ${
                    mobileOpen ? '-translate-y-[3.5px] -rotate-45' : ''
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
            className="overflow-hidden border-t border-rule bg-cream lg:hidden"
          >
            <div className="mx-auto max-w-7xl px-5 sm:px-8 py-5 flex flex-col divide-y divide-rule/70">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => {
                      setActiveId(link.id);
                      setMobileOpen(false);
                    }}
                    className={`flex items-center justify-between py-3.5 text-base tracking-[0.02em] transition-colors ${
                      isActive ? 'text-olive font-medium' : 'text-olive-muted hover:text-olive'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-olive" />}
                  </a>
                );
              })}

              {/* Facebook link inside drawer for extra-small screens */}
              <div className="pt-4 sm:hidden">
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-olive px-5 py-3 text-sm font-medium text-cream-light"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cream-light text-olive">
                    <FacebookGlyph className="h-3 w-3" />
                  </span>
                  <span>Follow Us on Facebook</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
