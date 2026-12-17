import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { BotanicalSprigSvg } from './BotanicalIcons';
import {
  DrawingRule,
  EditorialFade,
  MaskedReveal,
  SectionAccentBar,
} from './MotionPrimitives';

export const MissionSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const hillBackY = useTransform(scrollYProgress, [0, 1], [28, -22]);
  const hillFrontY = useTransform(scrollYProgress, [0, 1], [14, -32]);
  const sprigY = useTransform(scrollYProgress, [0, 1], [22, -16]);
  const sprigRotate = useTransform(scrollYProgress, [0, 1], [-2, 3]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-cream border-b border-rule"
    >
      {/* Layered Organic Sage Hills — anchored gracefully on mobile through ultrawide */}
      <motion.svg
        style={{ y: hillBackY }}
        viewBox="0 0 800 320"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 right-0 w-[92%] sm:w-[82%] max-w-[780px] opacity-65 sm:opacity-80"
      >
        <path
          d="M60 320C140 165 290 105 460 120C600 132 710 60 800 12V320H60Z"
          fill="#C9D3BF"
        />
      </motion.svg>

      <motion.svg
        style={{ y: hillFrontY }}
        viewBox="0 0 800 280"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 right-0 w-[85%] sm:w-[75%] max-w-[700px] opacity-60 sm:opacity-75"
      >
        <path
          d="M120 280C220 140 385 110 530 145C645 172 735 130 800 88V280H120Z"
          fill="#AEBFA2"
        />
      </motion.svg>

      <motion.div
        style={{ y: sprigY, rotate: sprigRotate }}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-4 sm:right-12 lg:right-16 xl:right-24 w-36 sm:w-48 lg:w-56 xl:w-64 opacity-75 sm:opacity-90"
      >
        <BotanicalSprigSvg className="w-full h-auto" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 md:px-10 lg:px-12 pt-16 pb-44 sm:pt-24 sm:pb-36 lg:py-32">
        <div className="max-w-xl lg:max-w-2xl space-y-8 sm:space-y-10">
          {/* Mission */}
          <div className="space-y-4">
            <SectionAccentBar />
            <MaskedReveal>
              <h2 className="font-display text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-olive">
                Our Mission
              </h2>
            </MaskedReveal>
            <EditorialFade delay={0.1}>
              <p className="font-serif italic text-[1.45rem] sm:text-2xl lg:text-[1.85rem] leading-[1.42] text-olive">
                “To transform organic waste into sustainable solutions, one pot at a time.”
              </p>
            </EditorialFade>
            <EditorialFade delay={0.18}>
              <p className="text-[14.5px] sm:text-[15.5px] leading-[1.8] text-olive-muted">
                BioShell Pot is committed to crafting functional, aesthetic decorative pots from
                upcycled eggshell waste through environmentally responsible production—upholding
                transparency, ethical partnerships, and practical accessibility for everyday
                communities.
              </p>
            </EditorialFade>
          </div>

          <DrawingRule className="h-[1px] w-36 sm:w-48" delay={0.1} />

          {/* Vision */}
          <EditorialFade delay={0.2} className="space-y-2.5 max-w-lg lg:max-w-xl">
            <p className="text-[11px] uppercase tracking-editorial text-sage">Our Vision</p>
            <p className="text-[15px] sm:text-[15.5px] leading-[1.8] text-olive">
              To become a leading advocate of sustainable living by transforming eggshell waste
              into innovative, durable, and eco-friendly products that inspire communities to
              practice environmental responsibility.
            </p>
          </EditorialFade>
        </div>
      </div>
    </section>
  );
};
