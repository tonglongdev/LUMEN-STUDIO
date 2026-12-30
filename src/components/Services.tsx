import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { SERVICES } from '../data/studioData';

interface ServicesProps {
  onInquireService: (serviceTitle: string) => void;
}

export function Services({ onInquireService }: ServicesProps) {
  const [expandedIndex, setExpandedIndex] = useState<string | null>(null);

  const toggleService = (index: string) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="services"
      className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-section lg:py-section-lg border-t border-outline-variant"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-4 lg:sticky lg:top-28">
          <h2 className="font-label text-[12px] font-medium uppercase tracking-[0.14em] text-on-surface pb-4">
            Services
          </h2>
          <p className="font-body text-[14px] leading-[1.68] text-on-surface-variant max-w-prose text-pretty">
            Full-cycle visual production from initial concept and casting through analog capture,
            darkroom proofing, and final print supervision.
          </p>
        </div>

        <div className="lg:col-span-8">
          <ul className="divide-y divide-outline-variant border-y border-outline-variant">
            {SERVICES.map((service) => {
              const isOpen = expandedIndex === service.index;
              return (
                <li key={service.index} className="transition-colors duration-200">
                  <button
                    type="button"
                    onClick={() => toggleService(service.index)}
                    aria-expanded={isOpen}
                    className="group w-full py-8 flex flex-col md:flex-row md:items-baseline justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="flex items-baseline gap-6 pr-4">
                      <span className="font-mono text-[12px] text-accent tabular-nums shrink-0">
                        {service.index}
                      </span>
                      <h3 className="headline-lg text-on-surface group-hover:text-accent transition-colors duration-200">
                        {service.title}
                      </h3>
                    </div>

                    <div className="flex items-start justify-between md:justify-end gap-6 md:max-w-xs w-full md:w-auto pl-10 md:pl-0">
                      <p className="font-body text-[14px] leading-[1.6] text-on-surface-variant text-pretty">
                        {service.shortDescription}
                      </p>
                      <span
                        aria-hidden="true"
                        className="mt-1 text-on-surface-variant group-hover:text-accent transition-colors shrink-0"
                      >
                        {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                      </span>
                    </div>
                  </button>

                  {isOpen && (
                    <div className="pb-9 pl-0 md:pl-11 grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-outline-variant/60 pt-6">
                      <div className="md:col-span-7 flex flex-col gap-4">
                        <p className="font-body text-[14px] leading-[1.68] text-on-surface-variant text-pretty">
                          {service.approach}
                        </p>
                        <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.06em] text-on-surface-variant">
                          <span>Timeline: {service.timeline}</span>
                          <span aria-hidden="true">·</span>
                          <span>{service.format}</span>
                        </div>
                        <div className="pt-3">
                          <button
                            type="button"
                            onClick={() => onInquireService(service.title)}
                            className="font-label text-[12px] font-medium uppercase tracking-[0.12em] text-on-primary bg-primary hover:bg-accent px-5 py-2.5 transition-colors duration-200 cursor-pointer"
                          >
                            Inquire About This Service
                          </button>
                        </div>
                      </div>

                      <div className="md:col-span-5">
                        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-on-surface-variant pb-3">
                          Included Deliverables
                        </p>
                        <ul className="flex flex-col gap-2">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="font-body text-[13px] leading-[1.55] text-on-surface border-b border-outline-variant/50 pb-2"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
