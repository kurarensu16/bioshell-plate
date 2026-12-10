import React from 'react';
import { FACEBOOK_URL } from '../data/studyData';
import { FacebookGlyph } from './BotanicalIcons';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-olive text-cream">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-10 lg:px-12 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-8 md:gap-0">
          {/* Left: Footer Brand Logo */}
          <div className="md:col-span-4 flex justify-center md:justify-start md:pr-8">
            <a href="#home" aria-label="Back to top — BioShell Plate">
              <img
                src="/images/logo-footer.png"
                alt="BioShell Plate — Eco on Every Plate"
                className="h-20 sm:h-24 w-auto object-contain transition-opacity duration-300 hover:opacity-90"
              />
            </a>
          </div>

          {/* Center: Signature Closing Statement */}
          <div className="md:col-span-5 border-t border-b border-cream/20 py-7 md:border-t-0 md:border-b-0 md:border-l md:border-r md:px-8 lg:px-10 md:py-2 text-center">
            <p className="font-serif italic text-xl sm:text-2xl leading-relaxed text-cream-light">
              Let’s build a more sustainable future together.
            </p>
            <p className="mt-2 text-[11px] sm:text-xs tracking-[0.06em] uppercase text-cream/65">
              Rizal Technological University &middot; May 2026
            </p>
          </div>

          {/* Right: Follow Us (Facebook Only) */}
          <div className="md:col-span-3 flex flex-col items-center md:items-end md:pl-8 gap-3">
            <span className="text-xs uppercase tracking-editorial text-cream/80">Follow Us</span>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="BioShell Plate on Facebook"
              className="group inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream-light text-olive transition-transform duration-300 hover:scale-105"
            >
              <FacebookGlyph className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
