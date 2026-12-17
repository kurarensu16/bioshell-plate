import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { EVERYDAY_HIGHLIGHTS, PROCESS_STAGES } from '../data/studyData';
import { LeafLineIcon, SparkleMark } from './BotanicalIcons';
import {
  EDITORIAL_EASE,
  EditorialFade,
  MaskedReveal,
  SectionAccentBar,
} from './MotionPrimitives';

export const ProcessSection: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [sheetTab, setSheetTab] = useState<'use' | 'care'>('use');

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 72%', 'end 68%'],
  });

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section id="process" className="relative bg-cream border-b border-rule">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-10 lg:px-12 py-16 sm:py-20 md:py-24 lg:py-28">
        {/* Section Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-end pb-10 sm:pb-14 border-b border-rule">
          <div className="lg:col-span-7 space-y-4">
            <SectionAccentBar />
            <MaskedReveal>
              <h2 className="font-display text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-olive">
                How It’s Made
              </h2>
            </MaskedReveal>
          </div>
          <EditorialFade delay={0.12} className="lg:col-span-5">
            <p className="text-[15px] xl:text-base leading-[1.8] text-olive-muted">
              Every BioShell Pot follows a clean, thoughtful process—turning everyday eggshell waste
              into sturdy, aesthetic decorative pots through gentle natural crafting.
            </p>
          </EditorialFade>
        </div>

        {/* Main Split: Scroll-Drawn Process Timeline + Sticky Everyday Guide */}
        <div className="pt-10 sm:pt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 xl:gap-16 items-start">
          {/* Left: Scroll-Tracked Process Journey */}
          <div ref={timelineRef} className="lg:col-span-7 relative">
            {/* Exact center-aligned vertical hairline track (x = 6.5px matches w-3.5 dot at left-0) */}
            <div
              aria-hidden="true"
              className="absolute left-[6.5px] top-2.5 bottom-2.5 w-[1px] bg-rule"
            />
            <motion.div
              aria-hidden="true"
              style={{ scaleY: lineScaleY }}
              className="absolute left-[6.25px] top-2.5 bottom-2.5 w-[1.5px] origin-top bg-olive"
            />

            <ol className="space-y-9 sm:space-y-12">
              {PROCESS_STAGES.map((stage, idx) => (
                <EditorialFade key={stage.step} delay={0.05 * idx} y={24}>
                  <li className="relative pl-8 sm:pl-11">
                    {/* Node Dot — locked to left-0 across all screen widths */}
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-olive bg-cream"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-olive" />
                    </span>

                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <div className="flex items-baseline gap-2.5 sm:gap-3">
                        <span className="font-mono text-xs text-sage">{stage.step}</span>
                        <h3 className="font-display text-xl sm:text-[1.35rem] xl:text-[1.45rem] font-semibold text-olive">
                          {stage.title}
                        </h3>
                      </div>
                      <span className="text-[11px] uppercase tracking-editorial text-sage">
                        {stage.label}
                      </span>
                    </div>

                    <p className="mt-2 sm:mt-2.5 text-[14.5px] sm:text-[15px] leading-[1.78] text-olive-muted">
                      {stage.summary}
                    </p>

                    <div className="mt-2.5 sm:mt-3 inline-flex items-center gap-2 text-xs font-medium text-olive/85">
                      <SparkleMark className="h-2.5 w-2.5 shrink-0 text-sage" />
                      <span>{stage.highlight}</span>
                    </div>
                  </li>
                </EditorialFade>
              ))}
            </ol>
          </div>

          {/* Right: Sticky Everyday Use & Care Guide */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <EditorialFade delay={0.18}>
              <div className="border border-rule bg-cream-light p-5 sm:p-7 lg:p-8 space-y-6">
                <div className="flex items-center justify-between border-b border-rule pb-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-editorial text-sage">
                      Everyday Guide
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-olive">
                      Use &amp; Care
                    </h3>
                  </div>

                  <div className="text-olive/75 shrink-0">
                    <LeafLineIcon className="h-9 w-9 sm:h-10 sm:w-10" />
                  </div>
                </div>

                {/* Shared-Element Tab Switcher */}
                <div
                  role="tablist"
                  aria-label="Everyday use and care tabs"
                  className="grid grid-cols-2 border border-rule bg-cream p-1"
                >
                  {(
                    [
                      { id: 'use', label: 'Everyday Use' },
                      { id: 'care', label: 'Care & Packaging' },
                    ] as const
                  ).map((tab) => {
                    const active = sheetTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        role="tab"
                        type="button"
                        aria-selected={active}
                        onClick={() => setSheetTab(tab.id)}
                        className={`relative min-h-[40px] px-2 py-2 text-xs font-medium tracking-[0.04em] transition-colors ${
                          active ? 'text-cream-light' : 'text-olive-muted hover:text-olive'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="guide-tab-bg"
                            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                            className="absolute inset-0 bg-olive"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Animated Panel Body */}
                <AnimatePresence mode="wait">
                  {sheetTab === 'use' ? (
                    <motion.dl
                      key="use"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                      className="divide-y divide-rule/80"
                    >
                      {EVERYDAY_HIGHLIGHTS.map((item) => (
                        <div key={item.label} className="py-3.5 first:pt-1 last:pb-0">
                          <dt className="text-[11px] uppercase tracking-editorial text-sage">
                            {item.label}
                          </dt>
                          <dd className="mt-1 text-sm leading-relaxed text-olive">{item.value}</dd>
                        </div>
                      ))}
                    </motion.dl>
                  ) : (
                    <motion.div
                      key="care"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                      className="space-y-4 text-sm leading-[1.75] text-olive-muted"
                    >
                      <div className="border-b border-rule/80 pb-3.5">
                        <p className="text-[11px] uppercase tracking-editorial text-sage">
                          Gentle Care
                        </p>
                        <p className="mt-1 text-olive">
                          Wipe gently with a dry or slightly damp soft cloth to remove dust and keep
                          your decorative pot looking fresh.
                        </p>
                      </div>
                      <div className="border-b border-rule/80 pb-3.5">
                        <p className="text-[11px] uppercase tracking-editorial text-sage">
                          Good to Know
                        </p>
                        <p className="mt-1 text-olive">
                          Best suited for indoor display; avoid prolonged soaking or heavy outdoor
                          rain. When a pot reaches the end of its life, it breaks down naturally or
                          can be returned through our Trade-and-Save initiative.
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-editorial text-sage">
                          Eco-Friendly Packaging
                        </p>
                        <p className="mt-1 text-olive">
                          Packed in recyclable brown paperboard boxes with a fitted paperboard
                          holder and brown paper carrier bag—staying plastic-free from pot to pack.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </EditorialFade>
          </div>
        </div>
      </div>
    </section>
  );
};
