import { PHILOSOPHY_IMAGE, SELECTED_CLIENTS } from '../data/studioData';
import { ArchivalImage } from './ArchivalImage';

export function Philosophy() {
  return (
    <section
      id="about"
      className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-section lg:py-section-lg border-t border-outline-variant"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 gap-x-gutter-xl items-start">
        {/* Asymmetric Large Typography */}
        <div className="lg:col-span-10 lg:col-start-1">
          <p className="font-label text-[12px] font-medium uppercase tracking-[0.14em] text-accent pb-4">
            Studio Philosophy
          </p>
          <h2 className="display-lg text-on-surface uppercase text-balance">
            Not Just Taking Pictures. Creating Perspectives.
          </h2>
        </div>

        {/* Editorial Image (Offset Left) */}
        <div className="lg:col-span-5 lg:col-start-2">
          <figure className="bg-surface-container-low overflow-hidden">
            <div className="aspect-[3/4] w-full overflow-hidden">
              <ArchivalImage
                src={PHILOSOPHY_IMAGE.src}
                alt={PHILOSOPHY_IMAGE.alt}
                fallbackTitle="Darkroom Proofing"
                fallbackMeta="Studio Archive · Fig. 07"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="pt-3 font-mono text-[11px] uppercase tracking-[0.06em] text-on-surface-variant bg-surface">
              {PHILOSOPHY_IMAGE.caption}
            </figcaption>
          </figure>
        </div>

        {/* Philosophy Text (Offset Right) */}
        <div className="lg:col-span-5 lg:col-start-8 lg:pt-20 flex flex-col gap-6">
          <p className="font-body text-[16px] leading-[1.68] text-on-surface text-pretty">
            Founded in 2019 between Paris and Milan, Lumen Studio approaches every commission with
            the patience of a darkroom and the rigor of an independent print publication.
          </p>
          <p className="font-body text-[14px] leading-[1.7] text-on-surface-variant text-pretty">
            We reject disposable imagery. Working primarily with natural light, medium-format film,
            and tactile set architecture, we build visual worlds that linger long after the page is
            turned.
          </p>

          <div className="pt-4 border-t border-outline-variant flex items-center justify-between gap-4">
            <span className="font-mono text-[12px] text-on-surface-variant uppercase tracking-[0.06em] tabular-nums">
              Est. 2019
            </span>
            <span className="font-mono text-[12px] text-on-surface-variant uppercase tracking-[0.06em] tabular-nums">
              48.8566° N, 2.3522° E
            </span>
          </div>

          {/* Quiet Selected Clients & Publications */}
          <div className="pt-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-on-surface-variant pb-4">
              Selected Clients &amp; Publications
            </p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 border-t border-outline-variant pt-4">
              {SELECTED_CLIENTS.map((client) => (
                <span
                  key={client}
                  className="font-headline text-[17px] text-on-surface/90 tracking-[-0.01em]"
                >
                  {client}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
