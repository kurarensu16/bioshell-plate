import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SparkleMark } from './BotanicalIcons';
import { EDITORIAL_EASE, SectionAccentBar } from './MotionPrimitives';

export const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const plateY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const arcY = useTransform(scrollYProgress, [0, 1], [0, 20]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden bg-cream-warm border-b border-rule"
    >
      {/* Responsive organic sage curved backdrop */}
      <motion.div
        style={{ y: arcY }}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-20 h-[340px] w-[340px] rounded-full bg-sage-soft/55 sm:-bottom-28 sm:-right-16 sm:h-[460px] sm:w-[460px] lg:bottom-auto lg:top-6 lg:-right-16 lg:h-[620px] lg:w-[620px] xl:h-[720px] xl:w-[720px] 2xl:right-[max(-4rem,calc(50%-48rem))]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 md:px-10 lg:px-12 pt-10 pb-16 sm:pt-14 sm:pb-20 md:pt-16 md:pb-24 lg:py-24 xl:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-10 xl:gap-12 items-center">
          {/* Editorial Left Column */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6 z-10">
            <SectionAccentBar delay={0.05} />

            <div className="space-y-2.5 sm:space-y-3">
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: '105%', opacity: 0.2 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.95, delay: 0.1, ease: EDITORIAL_EASE }}
                  className="font-display text-[clamp(2.5rem,6.5vw,4.75rem)] font-semibold leading-[1.04] tracking-[-0.02em] text-olive"
                >
                  Bioshell Plate
                </motion.h1>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.28, ease: EDITORIAL_EASE }}
                className="flex items-center gap-2.5 sm:gap-3 text-olive"
              >
                <SparkleMark className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 text-sage" />
                <p className="font-serif italic text-xl sm:text-2xl lg:text-[1.65rem] tracking-[0.02em] text-olive">
                  Eco on Every Plate
                </p>
                <SparkleMark className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 text-sage" />
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.38, ease: EDITORIAL_EASE }}
              className="max-w-lg text-[15px] sm:text-base xl:text-[17px] leading-[1.8] text-olive-muted"
            >
              A sustainable tableware solution made from recycled eggshells—reusable for everyday
              meals and naturally biodegradable after use.
            </motion.p>

            {/* Quiet editorial navigation cues */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.48, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-x-7 gap-y-3 pt-1 sm:pt-2"
            >
              <a
                href="#material"
                className="group inline-flex items-center gap-2.5 border-b border-olive pb-1 text-sm font-medium tracking-[0.03em] text-olive transition-colors hover:border-sage hover:text-sage"
              >
                <span>Explore Our Material</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </a>

              <a
                href="#study"
                className="editorial-link text-sm tracking-[0.03em] text-olive-muted hover:text-olive"
              >
                About the Study
              </a>
            </motion.div>
          </div>

          {/* Studio Product Visual Column */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <motion.div
              style={{ y: plateY }}
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.05, delay: 0.2, ease: EDITORIAL_EASE }}
              className="relative w-full max-w-[480px] sm:max-w-[540px] lg:max-w-[560px] xl:max-w-[600px]"
            >
              <div className="relative overflow-hidden rounded-tl-[88px] rounded-tr-[20px] rounded-br-[80px] rounded-bl-[20px] sm:rounded-tl-[130px] sm:rounded-tr-[24px] sm:rounded-br-[116px] sm:rounded-bl-[24px] lg:rounded-tl-[160px] lg:rounded-tr-[28px] lg:rounded-br-[140px] lg:rounded-bl-[28px] border border-olive/10 bg-cream-light shadow-[0_24px_60px_-32px_rgba(68,84,63,0.22)]">
                <img
                  src="/images/hero-plate.jpg"
                  alt="Round handcrafted BioShell Plate made from recycled eggshells with botanical olive sprig"
                  className="h-full w-full aspect-[4/3] object-cover transition-transform duration-700 ease-out hover:scale-[1.025]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
