import React from 'react';
import { STUDY_METRICS } from '../data/studyData';
import { LeafLineIcon } from './BotanicalIcons';
import {
  DrawingRule,
  EditorialFade,
  MaskedReveal,
  SectionAccentBar,
} from './MotionPrimitives';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative bg-cream border-b border-rule">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-10 lg:px-12 py-16 sm:py-20 md:py-24 lg:py-28">
        {/* Top Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-0 items-center">
          <div className="lg:col-span-6 lg:pr-12 xl:pr-16 space-y-5">
            <SectionAccentBar />
            <MaskedReveal>
              <h2 className="font-display text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-olive">
                What is
                <br />
                Bioshell Plate?
              </h2>
            </MaskedReveal>
            <EditorialFade delay={0.12} className="space-y-4">
              <p className="text-[15px] sm:text-[15.5px] xl:text-base leading-[1.8] text-olive-muted">
                BioShell Plate is an eco-friendly tableware innovation crafted from recycled
                eggshells, created to answer growing plastic waste while keeping everyday dining
                practical.
              </p>
              <p className="text-[14.5px] sm:text-[15px] leading-[1.8] text-olive-muted/90">
                Positioned thoughtfully between single-use disposables and permanent ceramic or
                glassware, it is built for multiple light-to-moderate uses at home, in local food
                stalls, cafés, catering services, and small gatherings—before breaking down
                naturally after disposal.
              </p>
            </EditorialFade>
          </div>

          {/* Mobile / Tablet Horizontal Divider */}
          <div className="lg:hidden">
            <DrawingRule className="h-[1px] w-full" delay={0.12} />
          </div>

          {/* Desktop Vertical Hairline Divider */}
          <div className="hidden lg:flex lg:col-span-1 justify-center self-stretch py-2">
            <DrawingRule orientation="vertical" className="w-[1px] h-full" delay={0.15} />
          </div>

          {/* Right Botanical Statement */}
          <EditorialFade
            delay={0.2}
            className="lg:col-span-5 lg:pl-8 xl:pl-10 flex flex-col items-start space-y-4 sm:space-y-5"
          >
            <div className="text-olive">
              <LeafLineIcon className="h-11 w-11 sm:h-12 sm:w-12" />
            </div>
            <p className="font-display text-2xl sm:text-[1.85rem] xl:text-[2rem] font-medium leading-[1.3] text-olive">
              A small change
              <br />
              for a big impact.
            </p>
            <p className="max-w-md text-sm sm:text-[14.5px] leading-[1.78] text-olive-muted">
              By turning discarded kitchen shells into durable, natural plates, BioShell Plate
              replaces single-use convenience with circular everyday utility across Mandaluyong City
              and beyond.
            </p>
          </EditorialFade>
        </div>

        {/* Horizontal Drawing Rule */}
        <div className="my-12 sm:my-16">
          <DrawingRule className="h-[1px] w-full" delay={0.1} />
        </div>

        {/* Study Context Typographic Ledger */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y divide-rule md:divide-y-0">
          {STUDY_METRICS.map((item, idx) => (
            <EditorialFade
              key={item.value}
              delay={0.08 * idx}
              className={`py-6 first:pt-0 last:pb-0 md:py-0 ${
                idx > 0 ? 'md:border-l md:border-rule md:pl-7 lg:pl-10' : ''
              } ${
                idx < STUDY_METRICS.length - 1 ? 'md:pr-7 lg:pr-10' : ''
              } flex flex-col justify-between space-y-3`}
            >
              <div>
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <span className="font-display text-3xl sm:text-4xl xl:text-[2.85rem] font-semibold tracking-[-0.02em] text-olive">
                    {item.value}
                  </span>
                  <span className="text-[11px] sm:text-xs uppercase tracking-editorial text-sage">
                    {item.unit}
                  </span>
                </div>
                <p className="mt-2.5 sm:mt-3 text-sm xl:text-[15px] leading-[1.75] text-olive-muted">
                  {item.label}
                </p>
              </div>
              <p className="pt-1 sm:pt-2 text-[11.5px] tracking-[0.04em] text-sage/90">
                — {item.source}
              </p>
            </EditorialFade>
          ))}
        </div>
      </div>
    </section>
  );
};
