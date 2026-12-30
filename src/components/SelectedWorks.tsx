import { useMemo, useState } from 'react';
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/studioData';
import { ArchivalImage } from './ArchivalImage';

interface SelectedWorksProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function SelectedWorks({ onSelectProject }: SelectedWorksProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [viewMode, setViewMode] = useState<'gallery' | 'index'>('gallery');
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const countLabel =
    filteredProjects.length < 10
      ? `0${filteredProjects.length}`
      : `${filteredProjects.length}`;

  return (
    <section
      id="work"
      className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-section lg:py-section-lg border-t border-outline-variant"
    >
      {/* Section Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md pb-8 items-baseline">
        <div className="lg:col-span-8">
          <h2 className="font-label text-[12px] font-medium uppercase tracking-[0.14em] text-on-surface">
            Selected Works — 2024 / 2026
          </h2>
        </div>
        <div className="lg:col-span-4 lg:text-right flex items-center lg:justify-end gap-6">
          <span className="font-mono text-[12px] text-on-surface-variant tabular-nums">
            Showing {countLabel} of 06
          </span>
        </div>
      </div>

      {/* Filter & View Mode Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-10 lg:pb-16 border-b border-outline-variant mb-12 lg:mb-16">
        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="flex flex-wrap items-center gap-x-5 gap-y-2"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`font-label text-[12px] tracking-[0.06em] pb-1 border-b transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-on-surface border-accent font-medium'
                    : 'text-on-surface-variant border-transparent hover:text-on-surface'
                }`}
              >
                {category === 'Portrait Photography'
                  ? 'Portrait'
                  : category === 'Commercial Campaign'
                    ? 'Commercial'
                    : category === 'Personal Project'
                      ? 'Personal'
                      : category}
              </button>
            );
          })}
        </div>

        {/* Gallery / Index segmented switch */}
        <div className="inline-flex items-center self-start md:self-auto border border-outline-variant bg-surface-container-low/60">
          <button
            type="button"
            onClick={() => setViewMode('gallery')}
            aria-pressed={viewMode === 'gallery'}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'gallery'
                ? 'bg-primary text-on-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <LayoutGrid size={13} />
            <span>Gallery</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('index')}
            aria-pressed={viewMode === 'index'}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'index'
                ? 'bg-primary text-on-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <List size={13} />
            <span>Index</span>
          </button>
        </div>
      </div>

      {/* Gallery View (Asymmetric 12-Column Editorial Grid matching Stitch) */}
      {viewMode === 'gallery' ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-section-sm lg:gap-y-section gap-x-gutter-lg lg:gap-x-gutter-xl items-start">
          {filteredProjects.map((project, idx) => {
            const layoutClass =
              activeCategory === 'All'
                ? project.gridClass
                : idx % 2 === 0
                  ? 'md:col-span-6'
                  : 'md:col-span-6 md:pt-12';

            return (
              <article key={project.id} className={layoutClass}>
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="group block w-full text-left bg-surface rounded-none cursor-pointer focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
                >
                  <div
                    className={`relative ${project.aspectClass} w-full bg-surface-container overflow-hidden`}
                  >
                    <ArchivalImage
                      src={project.image}
                      alt={project.alt}
                      fallbackTitle={project.title}
                      fallbackMeta={project.shortTag}
                      fallbackTone={project.fallbackTone}
                      className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
                        project.cropBleed
                          ? 'scale-[1.04] group-hover:scale-[1.09]'
                          : 'group-hover:scale-105'
                      }`}
                    />
                  </div>
                  <div className="pt-4 flex items-baseline justify-between gap-gutter-sm border-b border-outline-variant pb-2">
                    <h3 className="font-headline text-[20px] leading-[1.35] tracking-[-0.01em] text-on-surface uppercase transition-colors duration-200 group-hover:text-accent">
                      {project.title}
                    </h3>
                    <span className="font-mono text-[12px] text-on-surface-variant tabular-nums shrink-0">
                      {project.year}
                    </span>
                  </div>
                  <div className="pt-2 flex items-baseline justify-between gap-gutter-md">
                    <p className="font-label text-[12px] text-on-surface-variant uppercase tracking-[0.08em]">
                      {project.category}
                    </p>
                    <span className="font-mono text-[12px] text-accent uppercase tracking-[0.04em] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 whitespace-nowrap shrink-0">
                      {project.shortTag} →
                    </span>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      ) : (
        /* Index / Contact-Sheet View */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8">
            <div className="hidden md:grid grid-cols-12 gap-4 pb-3 border-b border-outline-variant font-mono text-[11px] uppercase tracking-[0.08em] text-on-surface-variant">
              <span className="col-span-1">No.</span>
              <span className="col-span-4">Title</span>
              <span className="col-span-3">Discipline</span>
              <span className="col-span-2">Location</span>
              <span className="col-span-2 text-right">Year</span>
            </div>
            <ul className="divide-y divide-outline-variant border-b border-outline-variant">
              {filteredProjects.map((project) => (
                <li key={project.id}>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    onMouseEnter={() => setHoveredProject(project)}
                    onFocus={() => setHoveredProject(project)}
                    className="group w-full py-5 grid grid-cols-12 gap-4 items-center text-left hover:bg-surface-container-low/70 px-2 -mx-2 transition-colors duration-200 cursor-pointer"
                  >
                    <span className="col-span-2 md:col-span-1 font-mono text-[12px] text-accent tabular-nums">
                      {project.index}
                    </span>
                    <span className="col-span-7 md:col-span-4 font-headline text-[20px] uppercase text-on-surface group-hover:text-accent transition-colors duration-200 truncate">
                      {project.title}
                    </span>
                    <span className="hidden md:block md:col-span-3 font-body text-[13px] text-on-surface-variant truncate">
                      {project.category}
                    </span>
                    <span className="hidden md:block md:col-span-2 font-mono text-[12px] text-on-surface-variant">
                      {project.location}
                    </span>
                    <span className="col-span-3 md:col-span-2 flex items-center justify-end gap-2 font-mono text-[12px] text-on-surface-variant tabular-nums">
                      <span>{project.year}</span>
                      <ArrowUpRight
                        size={14}
                        className="text-on-surface-variant group-hover:text-accent transition-colors"
                      />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Sticky Preview Plate on Desktop */}
          <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-28">
            {(() => {
              const preview = hoveredProject && filteredProjects.some((p) => p.id === hoveredProject.id)
                ? hoveredProject
                : filteredProjects[0];
              if (!preview) return null;
              return (
                <div className="flex flex-col gap-3">
                  <div className="aspect-[4/5] w-full bg-surface-container overflow-hidden">
                    <ArchivalImage
                      src={preview.image}
                      alt={preview.alt}
                      fallbackTitle={preview.title}
                      fallbackMeta={preview.shortTag}
                      fallbackTone={preview.fallbackTone}
                      className={`w-full h-full object-cover ${preview.cropBleed ? 'scale-[1.04]' : ''}`}
                    />
                  </div>
                  <div className="flex items-baseline justify-between border-t border-outline-variant pt-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-on-surface-variant">
                      {preview.camera}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-accent">
                      {preview.stock}
                    </span>
                  </div>
                  <p className="font-body text-[13px] text-on-surface-variant text-pretty">
                    {preview.note}
                  </p>
                </div>
              );
            })()}
          </aside>
        </div>
      )}
    </section>
  );
}
