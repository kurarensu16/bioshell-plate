import React from 'react';
import { FACEBOOK_URL, STUDY_INFO } from '../data/studyData';
import { FacebookGlyph, SparkleMark } from './BotanicalIcons';
import {
  DrawingRule,
  EditorialFade,
  MaskedReveal,
  SectionAccentBar,
} from './MotionPrimitives';

export const StudyColophon: React.FC = () => {
  return (
    <section id="study" className="relative bg-cream-light">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-10 lg:px-12 py-16 sm:py-20 md:py-24 lg:py-28">
        {/* Top Colophon Header */}
        <div className="space-y-4 max-w-3xl">
          <SectionAccentBar />
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-editorial text-sage">
            <SparkleMark className="h-2.5 w-2.5 shrink-0" />
            <span>Undergraduate Feasibility Study &middot; {STUDY_INFO.date}</span>
          </div>
          <MaskedReveal>
            <h2 className="font-display text-[clamp(1.65rem,3.4vw,2.35rem)] font-semibold leading-[1.2] tracking-[-0.015em] text-olive">
              {STUDY_INFO.title}
            </h2>
          </MaskedReveal>
        </div>

        <div className="my-10 sm:my-12">
          <DrawingRule className="h-[1px] w-full" />
        </div>

        {/* Two-Column Publication Colophon */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0">
          {/* Left: Academic Context */}
          <EditorialFade delay={0.1} className="lg:col-span-6 lg:pr-12 xl:pr-14 space-y-6">
            <div>
              <p className="text-[11px] uppercase tracking-editorial text-sage">Institution</p>
              <p className="mt-1.5 font-display text-xl sm:text-[1.35rem] font-semibold text-olive">
                {STUDY_INFO.institution}
              </p>
              <p className="mt-0.5 text-sm text-olive-muted">{STUDY_INFO.college}</p>
              <p className="text-sm text-olive-muted/85">{STUDY_INFO.campus}</p>
            </div>

            <div className="border-t border-rule pt-5">
              <p className="text-[11px] uppercase tracking-editorial text-sage">Academic Program</p>
              <p className="mt-1.5 text-sm leading-relaxed text-olive">{STUDY_INFO.degree}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-rule pt-5">
              <div>
                <p className="text-[11px] uppercase tracking-editorial text-sage">
                  Research Adviser
                </p>
                <p className="mt-1.5 text-sm font-medium text-olive">{STUDY_INFO.adviser}</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-editorial text-sage">Study Location</p>
                <p className="mt-1.5 text-sm text-olive-muted">{STUDY_INFO.studyLocation}</p>
              </div>
            </div>
          </EditorialFade>

          {/* Mobile / Tablet Divider */}
          <div className="lg:hidden">
            <DrawingRule className="h-[1px] w-full" delay={0.12} />
          </div>

          {/* Desktop Vertical Hairline */}
          <div className="hidden lg:flex lg:col-span-1 justify-center">
            <DrawingRule orientation="vertical" className="w-[1px] h-full" delay={0.15} />
          </div>

          {/* Right: Researchers Roster & Facebook Page CTA */}
          <EditorialFade
            delay={0.18}
            className="lg:col-span-5 lg:pl-8 xl:pl-10 flex flex-col justify-between space-y-8"
          >
            <div>
              <p className="text-[11px] uppercase tracking-editorial text-sage">
                Proponents &amp; Researchers
              </p>
              <ol className="mt-4 divide-y divide-rule border-t border-b border-rule">
                {STUDY_INFO.proponents.map((name, idx) => (
                  <li
                    key={name}
                    className="flex items-baseline justify-between gap-4 py-3 text-sm transition-colors hover:text-olive"
                  >
                    <span className="font-medium text-olive">{name}</span>
                    <span className="font-mono text-xs shrink-0 text-sage">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-col items-start sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <p className="text-xs leading-relaxed text-olive-muted sm:max-w-[240px]">
                Follow our journey, prototypes, and sustainability updates on Facebook.
              </p>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex shrink-0 items-center gap-2.5 rounded-full border border-olive bg-transparent px-5 py-2.5 text-xs font-medium uppercase tracking-[0.08em] text-olive transition-all duration-300 hover:bg-olive hover:text-cream-light"
              >
                <FacebookGlyph className="h-3.5 w-3.5" />
                <span>Facebook Page</span>
              </a>
            </div>
          </EditorialFade>
        </div>
      </div>
    </section>
  );
};
