import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/studioData';
import { ArchivalImage } from './ArchivalImage';

interface ProjectLightboxProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (project: ProjectItem) => void;
  onInquire: (subject: string) => void;
}

export function ProjectLightbox({
  project,
  onClose,
  onNavigate,
  onInquire,
}: ProjectLightboxProps) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      const idx = PROJECTS.findIndex((p) => p.id === project.id);
      if (idx === -1) return;
      if (e.key === 'ArrowRight') {
        const next = PROJECTS[(idx + 1) % PROJECTS.length];
        onNavigate(next);
      } else if (e.key === 'ArrowLeft') {
        const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
        onNavigate(prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  const currentIdx = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="monograph-modal-title"
      className="fixed inset-0 z-50 bg-primary/85 flex items-center justify-center p-4 md:p-8 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface text-on-surface max-w-5xl w-full border border-primary my-auto flex flex-col max-h-[92vh] overflow-hidden">
        {/* Top Modal Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-outline-variant shrink-0">
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent flex flex-wrap items-center gap-x-2">
              <span className="tabular-nums">Plate {project.index} / 06</span>
              <span aria-hidden="true" className="text-outline">
                ·
              </span>
              <span>{project.category}</span>
              <span aria-hidden="true" className="text-outline">
                ·
              </span>
              <span className="tabular-nums">{project.year}</span>
            </p>
            <h3
              id="monograph-modal-title"
              className="headline-lg text-on-surface uppercase pt-1 truncate"
            >
              {project.title}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? 'Fit image to frame' : 'Zoom image'}
              className="inline-flex items-center gap-1.5 font-label text-[11px] uppercase tracking-[0.1em] text-on-surface border border-outline-variant px-3 py-2 hover:border-primary transition-colors duration-200 cursor-pointer"
            >
              {zoomed ? <ZoomOut size={14} /> : <ZoomIn size={14} />}
              <span className="hidden sm:inline">{zoomed ? 'Fit' : 'Zoom'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project view"
              className="inline-flex items-center gap-1.5 font-label text-[11px] uppercase tracking-[0.1em] text-on-surface border border-outline-variant px-3 py-2 hover:border-primary hover:text-accent transition-colors duration-200 cursor-pointer"
            >
              <X size={14} />
              <span>Close</span>
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto grid grid-cols-1 lg:grid-cols-12 flex-1">
          {/* Photography Pane */}
          <div className="lg:col-span-7 bg-surface-container flex items-center justify-center overflow-hidden min-h-[280px] max-h-[62vh] lg:max-h-none">
            <div
              onClick={() => setZoomed((z) => !z)}
              className={`w-full h-full flex items-center justify-center transition-transform duration-500 ease-out cursor-zoom-in ${
                zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'
              }`}
            >
              <ArchivalImage
                src={project.image}
                alt={project.alt}
                fallbackTitle={project.title}
                fallbackMeta={project.shortTag}
                fallbackTone={project.fallbackTone}
                className={`w-full h-full object-contain lg:object-cover max-h-[62vh] ${
                  project.cropBleed && !zoomed ? 'scale-[1.04]' : ''
                }`}
              />
            </div>
          </div>

          {/* Monograph Metadata Pane */}
          <div className="lg:col-span-5 p-6 lg:p-8 flex flex-col justify-between gap-8 border-t lg:border-t-0 lg:border-l border-outline-variant">
            <div className="flex flex-col gap-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-on-surface-variant pb-2">
                  Editorial Note
                </p>
                <p className="font-body text-[14px] leading-[1.68] text-on-surface text-pretty">
                  {project.extendedNote}
                </p>
              </div>

              {/* Technical Specs */}
              <div className="border-t border-outline-variant pt-4 grid grid-cols-2 gap-y-3 gap-x-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-on-surface-variant">
                    Client
                  </p>
                  <p className="font-body text-[13px] text-on-surface pt-0.5">{project.client}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-on-surface-variant">
                    Location
                  </p>
                  <p className="font-body text-[13px] text-on-surface pt-0.5">{project.location}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-on-surface-variant">
                    Camera &amp; Lens
                  </p>
                  <p className="font-body text-[13px] text-on-surface pt-0.5">
                    {project.camera} · {project.lens}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-on-surface-variant">
                    Film Stock
                  </p>
                  <p className="font-body text-[13px] text-on-surface pt-0.5">{project.stock}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-on-surface-variant">
                    Exposure
                  </p>
                  <p className="font-mono text-[12px] text-on-surface pt-0.5 tabular-nums">
                    {project.exposure}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-on-surface-variant">
                    Print Edition
                  </p>
                  <p className="font-body text-[13px] text-on-surface pt-0.5">{project.edition}</p>
                </div>
              </div>

              {/* Credits */}
              <div className="border-t border-outline-variant pt-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-on-surface-variant pb-2">
                  Selected Credits
                </p>
                <dl className="flex flex-col gap-1.5">
                  {project.credits.map((credit) => (
                    <div
                      key={credit.role}
                      className="flex items-baseline justify-between gap-4 text-[13px]"
                    >
                      <dt className="text-on-surface-variant">{credit.role}</dt>
                      <dd className="text-on-surface text-right">{credit.name}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="pt-4 border-t border-outline-variant">
              <button
                type="button"
                onClick={() => onInquire(`Print / Series Inquiry: ${project.title}`)}
                className="w-full py-3 font-label text-[12px] font-medium uppercase tracking-[0.12em] text-on-primary bg-primary hover:bg-accent transition-colors duration-200 cursor-pointer"
              >
                Inquire About Prints or Commission
              </button>
            </div>
          </div>
        </div>

        {/* Footer Next / Prev Controls */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-t border-outline-variant bg-surface-container-low/60 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate(prevProject)}
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-on-surface hover:text-accent transition-colors duration-200 cursor-pointer truncate"
          >
            <ArrowLeft size={14} className="shrink-0" />
            <span className="truncate">Prev: {prevProject.title}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate(nextProject)}
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-on-surface hover:text-accent transition-colors duration-200 cursor-pointer truncate"
          >
            <span className="truncate">Next: {nextProject.title}</span>
            <ArrowRight size={14} className="shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
}
