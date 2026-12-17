import React from 'react';
import { COMPARISON_ROWS } from '../data/studyData';
import { GlobeLineIcon, LeafLineIcon, RecycleLineIcon } from './BotanicalIcons';
import {
  DrawingRule,
  EditorialFade,
  MaskedReveal,
  SectionAccentBar,
} from './MotionPrimitives';

const PILLARS = [
  {
    title: 'Reduces Plastic Waste',
    description:
      'Replaces conventional plastic and synthetic resin pots across homes, desks, and offices.',
    Icon: RecycleLineIcon,
  },
  {
    title: 'Eco-Friendly Material',
    description:
      'Non-toxic, natural decorative pots crafted from upcycled eggshells and plant-derived binders.',
    Icon: LeafLineIcon,
  },
  {
    title: 'Supports a Greener Planet',
    description:
      'Encourages circular habits—from kitchen waste recovery to our Trade-and-Save return model.',
    Icon: GlobeLineIcon,
  },
] as const;

export const BenefitsSection: React.FC = () => {
  return (
    <section id="benefits" className="relative bg-cream-warm border-b border-rule">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-10 lg:px-12 py-16 sm:py-20 md:py-24 lg:py-28">
        {/* Top Benefits Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-0 items-center">
          <div className="lg:col-span-4 lg:pr-10 xl:pr-12 space-y-4">
            <SectionAccentBar />
            <MaskedReveal>
              <h2 className="font-display text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-olive">
                Benefits
              </h2>
            </MaskedReveal>
            <EditorialFade delay={0.1}>
              <p className="text-[15px] sm:text-[15.5px] leading-[1.78] text-olive-muted">
                A greener choice for a more sustainable tomorrow—combining everyday convenience with
                genuine waste-to-product value.
              </p>
            </EditorialFade>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-rule border-t lg:border-t-0 lg:border-l border-rule pt-4 sm:pt-8 lg:pt-0">
            {PILLARS.map(({ title, description, Icon }, idx) => (
              <EditorialFade
                key={title}
                delay={0.1 * idx}
                className="group flex flex-col items-center text-center px-3 sm:px-4 lg:px-6 py-7 sm:py-3"
              >
                <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-sage-mist text-olive transition-transform duration-500 ease-out group-hover:-translate-y-1">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-4 sm:mt-5 font-display text-lg font-semibold leading-snug text-olive">
                  {title}
                </h3>
                <p className="mt-2 text-[13.5px] sm:text-sm leading-[1.7] text-olive-muted max-w-xs">
                  {description}
                </p>
              </EditorialFade>
            ))}
          </div>
        </div>

        {/* Hairline Divider */}
        <div className="my-12 sm:my-16">
          <DrawingRule className="h-[1px] w-full" />
        </div>

        {/* Market Positioning Comparison */}
        <div className="space-y-7 sm:space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-editorial text-sage">
                Comparative Positioning
              </p>
              <MaskedReveal>
                <h3 className="font-display text-2xl sm:text-[2rem] font-semibold text-olive">
                  How BioShell Pot Compares
                </h3>
              </MaskedReveal>
            </div>
            <EditorialFade delay={0.1}>
              <p className="max-w-md text-sm leading-relaxed text-olive-muted">
                Bridging the gap between synthetic plastic planters and energy-intensive ceramic
                pots by combining aesthetic durability with natural biodegradability.
              </p>
            </EditorialFade>
          </div>

          {/* Mobile Stacked Editorial Ledger (< md) — Zero horizontal scroll */}
          <div className="md:hidden border-t border-b border-rule divide-y divide-rule">
            {COMPARISON_ROWS.map((row, idx) => (
              <EditorialFade
                key={row.option}
                delay={0.05 * idx}
                className={`py-5 px-4 space-y-3 ${
                  row.isFeatured ? 'bg-sage-mist/65' : 'bg-transparent'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h4
                    className={`font-display text-lg ${
                      row.isFeatured ? 'font-semibold text-olive' : 'font-medium text-olive/85'
                    }`}
                  >
                    {row.option}
                  </h4>
                  {row.isFeatured && (
                    <span className="text-[10.5px] uppercase tracking-editorial text-olive font-medium border border-olive/30 px-2 py-0.5">
                      Featured
                    </span>
                  )}
                </div>

                <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
                  <div>
                    <dt className="uppercase tracking-wider text-sage text-[10px]">Material</dt>
                    <dd className="mt-0.5 text-olive-muted">{row.material}</dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-wider text-sage text-[10px]">Usability</dt>
                    <dd className="mt-0.5 text-olive-muted">{row.reusability}</dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-wider text-sage text-[10px]">End of Life</dt>
                    <dd className="mt-0.5 text-olive-muted">{row.endOfLife}</dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-wider text-sage text-[10px]">Impact</dt>
                    <dd className="mt-0.5 text-olive-muted">{row.wasteImpact}</dd>
                  </div>
                </dl>
              </EditorialFade>
            ))}
          </div>

          {/* Tablet & Desktop Editorial Table (md+) */}
          <EditorialFade delay={0.15} className="hidden md:block overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-t border-b border-olive/30 text-[11px] uppercase tracking-editorial text-sage">
                  <th className="py-3.5 pr-4 font-medium">Decorative Pot Option</th>
                  <th className="py-3.5 px-4 font-medium">Primary Material</th>
                  <th className="py-3.5 px-4 font-medium">Usability</th>
                  <th className="py-3.5 px-4 font-medium">End of Life</th>
                  <th className="py-3.5 pl-4 font-medium">Environmental Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.option}
                    className={`transition-colors duration-300 ${
                      row.isFeatured
                        ? 'bg-sage-mist/65 font-medium text-olive'
                        : 'text-olive-muted hover:bg-cream/65'
                    }`}
                  >
                    <td className="py-4 pr-4">
                      <span
                        className={
                          row.isFeatured
                            ? 'font-display text-base font-semibold text-olive'
                            : 'font-medium text-olive/85'
                        }
                      >
                        {row.option}
                      </span>
                    </td>
                    <td className="py-4 px-4">{row.material}</td>
                    <td className="py-4 px-4">{row.reusability}</td>
                    <td className="py-4 px-4">{row.endOfLife}</td>
                    <td className="py-4 pl-4">{row.wasteImpact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </EditorialFade>
        </div>
      </div>
    </section>
  );
};
