import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface ContactProps {
  onOpenInquiry: () => void;
  savedBriefCount: number;
}

export function Contact({ onOpenInquiry, savedBriefCount }: ContactProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hello@lumenstudio.art');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-section lg:py-section-lg border-t border-outline-variant"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
        <div className="lg:col-span-7">
          <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-accent pb-4">
            Commissions &amp; Inquiries
          </p>
          <h2 className="display-lg text-on-surface uppercase text-balance">
            Have Something in Mind?
          </h2>
          <div className="pt-8 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={onOpenInquiry}
              className="px-6 py-3 font-label text-[12px] font-medium uppercase tracking-[0.12em] text-on-primary bg-primary hover:bg-accent transition-colors duration-200 cursor-pointer"
            >
              Send Commission Brief
            </button>
            {savedBriefCount > 0 && (
              <button
                type="button"
                onClick={onOpenInquiry}
                className="font-mono text-[12px] uppercase tracking-[0.06em] text-on-surface-variant hover:text-accent underline underline-offset-4 transition-colors duration-200 cursor-pointer tabular-nums"
              >
                View Sent Briefs ({savedBriefCount})
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-5 lg:items-end">
          <div className="flex items-center gap-3">
            <a
              href="mailto:hello@lumenstudio.art"
              className="headline-md text-on-surface border-b border-primary pb-1 hover:text-accent hover:border-accent transition-colors duration-200"
            >
              hello@lumenstudio.art
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              title="Copy email address"
              className="p-2 border border-outline-variant text-on-surface-variant hover:border-primary hover:text-on-surface transition-colors duration-200 cursor-pointer"
            >
              {copied ? <Check size={15} className="text-accent" /> : <Copy size={15} />}
            </button>
          </div>
          {copied && (
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
              Email copied to clipboard
            </span>
          )}
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-[13px] font-medium uppercase tracking-[0.1em] text-on-surface-variant hover:text-accent transition-colors duration-200"
          >
            Instagram — @lumenstudio.paris
          </a>
        </div>
      </div>
    </section>
  );
}
