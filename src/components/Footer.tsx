export function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <span className="font-mono text-[12px] uppercase tracking-[0.06em] text-on-surface-variant">
          Paris — 14 Rue de Turenne, 75004
        </span>

        <a
          href="#top"
          className="font-mono text-[12px] uppercase tracking-[0.06em] text-on-surface-variant hover:text-accent transition-colors duration-200"
        >
          Back to Top ↑
        </a>

        <span className="font-mono text-[12px] uppercase tracking-[0.06em] text-on-surface-variant">
          © 2026 Lumen Studio. All rights reserved.
        </span>
      </div>
    </footer>
  );
}
