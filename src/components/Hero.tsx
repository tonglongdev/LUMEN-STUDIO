import { HERO_IMAGE } from '../data/studioData';
import { ArchivalImage } from './ArchivalImage';

export function Hero() {
  return (
    <section className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin pt-10 lg:pt-12 pb-section lg:pb-section-lg">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Asymmetric Editorial Headline overlapping photography */}
        <div className="lg:col-span-8 lg:row-start-1 lg:col-start-1 z-10 bg-surface pr-0 lg:pr-gutter-xl pb-4 lg:pb-gutter-xl">
          <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-accent pb-4 flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span>Paris &amp; Milan</span>
            <span aria-hidden="true" className="text-outline">
              ·
            </span>
            <span>Independent Photography Studio</span>
            <span aria-hidden="true" className="text-outline">
              ·
            </span>
            <span className="text-on-surface-variant">Available for Q1 2027</span>
          </p>
          <h1 className="display-xl text-on-surface uppercase text-balance">
            We Frame What Matters.
          </h1>
        </div>

        {/* Asymmetric Cinematic Fashion Portrait */}
        <div className="lg:col-span-10 lg:col-start-3 lg:row-start-1 lg:pt-14">
          <figure className="relative bg-surface-container-low overflow-hidden aspect-[16/10] lg:aspect-[16/9]">
            <ArchivalImage
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              loading="eager"
              fallbackTitle="Lumen Studio"
              fallbackMeta="Paris Archive · 120mm Film"
              className="w-full h-full object-cover object-center"
            />
          </figure>
        </div>

        {/* Supporting Text & Scroll Indicator */}
        <div className="lg:col-span-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg pt-6 lg:pt-gutter-lg items-end">
          <div className="lg:col-span-5 lg:col-start-1">
            <p className="font-body text-[15px] lg:text-[16px] leading-[1.65] text-on-surface-variant max-w-prose text-pretty">
              An independent creative photography and art direction practice crafting tactile
              visual narratives for international fashion publications, cultural institutions, and
              discerning brands.
            </p>
          </div>

          <div className="lg:col-span-3 lg:col-start-10 flex items-center lg:justify-end">
            <a
              href="#work"
              className="group inline-flex items-center gap-gutter-md font-mono text-[12px] uppercase tracking-[0.08em] text-on-surface hover:text-accent transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              <span
                className="w-8 h-px bg-primary group-hover:bg-accent transition-colors duration-200"
                aria-hidden="true"
              />
              <span>Scroll to Explore</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
