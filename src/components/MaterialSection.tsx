import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MATERIALS } from '../data/studyData';
import {
  EDITORIAL_EASE,
  EditorialFade,
  MaskedReveal,
  SectionAccentBar,
} from './MotionPrimitives';

export const MaterialSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(MATERIALS[0].id);

  const handleHoverSelect = (id: string) => {
    if (typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches) {
      setSelectedId(id);
    }
  };

  return (
    <section id="material" className="relative overflow-hidden bg-cream-warm border-b border-rule">
      {/* Subtle organic sage curve accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 bottom-12 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 h-[320px] w-[320px] sm:h-[420px] sm:w-[420px] lg:h-[460px] lg:w-[460px] rounded-full bg-sage-soft/45 2xl:right-[max(-7rem,calc(50%-48rem))]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 md:px-10 lg:px-12 py-16 sm:py-20 md:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-12 xl:gap-16 items-center">
          {/* Left Column: Heading + Interactive Ingredient Ledger */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-7">
            <div className="space-y-4">
              <SectionAccentBar />
              <MaskedReveal>
                <h2 className="font-display text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-olive">
                  What It’s
                  <br />
                  Made Of?
                </h2>
              </MaskedReveal>
              <EditorialFade delay={0.1}>
                <p className="max-w-lg text-[15px] sm:text-[15.5px] xl:text-base leading-[1.78] text-olive-muted">
                  A unique blend of recycled eggshells and natural binders—crafted to create a
                  durable, aesthetic, and biodegradable decorative pot. Select each ingredient to
                  learn why it’s used.
                </p>
              </EditorialFade>
            </div>

            {/* Interactive Ingredient Accordion */}
            <div className="border-t border-b border-rule divide-y divide-rule">
              {MATERIALS.map((item) => {
                const isSelected = item.id === selectedId;
                return (
                  <div key={item.id} className="relative">
                    <button
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      onMouseEnter={() => handleHoverSelect(item.id)}
                      aria-expanded={isSelected}
                      className="group relative flex w-full items-center sm:items-baseline justify-between gap-3 py-4 text-left transition-colors focus:outline-none"
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="material-active-indicator"
                          transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                          className="absolute left-0 top-3 bottom-3 w-[2px] bg-olive"
                        />
                      )}

                      <div
                        className={`flex items-baseline gap-3 sm:gap-4 min-w-0 transition-transform duration-300 ${
                          isSelected ? 'translate-x-3 sm:translate-x-3.5' : 'group-hover:translate-x-2'
                        }`}
                      >
                        <span className="font-mono text-xs shrink-0 text-sage">{item.number}</span>
                        <div className="min-w-0">
                          <span
                            className={`block font-display text-lg sm:text-[1.22rem] transition-colors ${
                              isSelected ? 'font-semibold text-olive' : 'font-medium text-olive/80'
                            }`}
                          >
                            {item.name}
                          </span>
                          {/* Role neatly stacked below name on small phones */}
                          <span className="block sm:hidden mt-0.5 text-xs text-sage">
                            {item.role}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="hidden sm:inline text-xs tracking-[0.03em] text-sage">
                          {item.role}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`sm:hidden font-mono text-sm text-olive/70 transition-transform duration-300 ${
                            isSelected ? 'rotate-45' : ''
                          }`}
                        >
                          +
                        </span>
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.div
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="pb-5 pl-8 sm:pl-10 pr-2 space-y-1.5">
                            <p className="text-sm font-medium text-olive">{item.summary}</p>
                            <p className="text-sm leading-[1.72] text-olive-muted">{item.detail}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Studio Eggshells Photograph */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <EditorialFade
              delay={0.15}
              className="w-full max-w-[520px] lg:max-w-none"
            >
              <div className="relative overflow-hidden rounded-tl-[72px] rounded-tr-[20px] rounded-br-[20px] rounded-bl-[72px] sm:rounded-tl-[110px] sm:rounded-tr-[24px] sm:rounded-br-[24px] sm:rounded-bl-[110px] lg:rounded-tl-[130px] lg:rounded-bl-[130px] border border-olive/10 bg-cream-light shadow-[0_22px_55px_-30px_rgba(68,84,63,0.2)]">
                <img
                  src="/images/eggshells-material.jpg"
                  alt="Clean cracked chicken eggshells beside fine pulverized eggshell powder on natural cream stone"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
            </EditorialFade>
          </div>
        </div>
      </div>
    </section>
  );
};
