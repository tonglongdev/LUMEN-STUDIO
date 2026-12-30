import { useEffect, useState, type FormEvent } from 'react';
import { Check, Trash2, X } from 'lucide-react';
import { SERVICES } from '../data/studioData';

export interface SavedBrief {
  id: string;
  name: string;
  email: string;
  service: string;
  timeline: string;
  budget: string;
  message: string;
  submittedAt: string;
}

interface InquiryModalProps {
  open: boolean;
  defaultSubject: string;
  savedBriefs: SavedBrief[];
  onClose: () => void;
  onSaveBrief: (brief: SavedBrief) => void;
  onDeleteBrief: (id: string) => void;
}

const BUDGET_RANGES = [
  'Under €10,000',
  '€10,000 — €25,000',
  '€25,000 — €50,000',
  '€50,000+',
  'Editorial / Print Edition',
];

export function InquiryModal({
  open,
  defaultSubject,
  savedBriefs,
  onClose,
  onSaveBrief,
  onDeleteBrief,
}: InquiryModalProps) {
  const [tab, setTab] = useState<'form' | 'saved'>('form');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(SERVICES[0].title);
  const [timeline, setTimeline] = useState('');
  const [budget, setBudget] = useState(BUDGET_RANGES[1]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedBrief, setSubmittedBrief] = useState<SavedBrief | null>(null);

  useEffect(() => {
    if (!open) return;
    setTab('form');
    setSubmittedBrief(null);
    setError('');
    if (defaultSubject) {
      const matchedService = SERVICES.find((s) => s.title === defaultSubject);
      if (matchedService) {
        setService(matchedService.title);
      } else {
        setMessage((prev) => (prev ? prev : `${defaultSubject}\n\n`));
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, defaultSubject, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and project brief.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    const newBrief: SavedBrief = {
      id: `brief-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      service,
      timeline: timeline.trim() || 'Flexible',
      budget,
      message: message.trim(),
      submittedAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    onSaveBrief(newBrief);
    setSubmittedBrief(newBrief);
    setError('');
    setName('');
    setEmail('');
    setTimeline('');
    setMessage('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      className="fixed inset-0 z-50 bg-primary/80 flex items-center justify-center p-4 md:p-6 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface text-on-surface max-w-2xl w-full border border-primary my-auto max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-outline-variant">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
              Paris &amp; Milan Studio
            </p>
            <h3 id="inquiry-modal-title" className="headline-md text-on-surface uppercase pt-1">
              Commission Inquiry
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry modal"
            className="inline-flex items-center gap-1.5 font-label text-[11px] uppercase tracking-[0.1em] text-on-surface border border-outline-variant px-3 py-2 hover:border-primary hover:text-accent transition-colors duration-200 cursor-pointer"
          >
            <X size={14} />
            <span>Close</span>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-outline-variant px-6 gap-6 bg-surface-container-low/50">
          <button
            type="button"
            onClick={() => setTab('form')}
            className={`py-3 font-mono text-[11px] uppercase tracking-[0.08em] border-b-2 transition-colors duration-200 cursor-pointer ${
              tab === 'form'
                ? 'border-accent text-on-surface font-medium'
                : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            New Brief
          </button>
          <button
            type="button"
            onClick={() => setTab('saved')}
            className={`py-3 font-mono text-[11px] uppercase tracking-[0.08em] border-b-2 transition-colors duration-200 cursor-pointer tabular-nums ${
              tab === 'saved'
                ? 'border-accent text-on-surface font-medium'
                : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Saved Briefs ({savedBriefs.length})
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {tab === 'form' ? (
            submittedBrief ? (
              <div className="py-6 flex flex-col gap-5">
                <div className="inline-flex items-center gap-2 text-accent font-mono text-[12px] uppercase tracking-[0.08em]">
                  <Check size={16} />
                  <span>Brief Recorded</span>
                </div>
                <h4 className="headline-md text-on-surface">
                  Thank you, {submittedBrief.name}.
                </h4>
                <p className="font-body text-[14px] leading-[1.68] text-on-surface-variant text-pretty">
                  Your commission brief for <strong>{submittedBrief.service}</strong> has been saved
                  locally for your reference. For immediate production inquiries, write directly to{' '}
                  <a
                    href={`mailto:hello@lumenstudio.art?subject=${encodeURIComponent(submittedBrief.service)}`}
                    className="text-on-surface underline underline-offset-4 hover:text-accent"
                  >
                    hello@lumenstudio.art
                  </a>
                  .
                </p>
                <div className="pt-4 border-t border-outline-variant flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setSubmittedBrief(null)}
                    className="px-5 py-2.5 font-label text-[12px] font-medium uppercase tracking-[0.1em] border border-primary text-on-surface hover:bg-primary hover:text-on-primary transition-colors duration-200 cursor-pointer"
                  >
                    Send Another Brief
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2.5 font-label text-[12px] font-medium uppercase tracking-[0.1em] bg-primary text-on-primary hover:bg-accent transition-colors duration-200 cursor-pointer"
                  >
                    Return to Portfolio
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-on-surface-variant">
                      Full Name *
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Claire Beaumont"
                      className="bg-surface-container-lowest border border-outline-variant px-3 py-2.5 font-body text-[14px] text-on-surface focus:border-primary focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-on-surface-variant">
                      Email Address *
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="claire@publication.com"
                      className="bg-surface-container-lowest border border-outline-variant px-3 py-2.5 font-body text-[14px] text-on-surface focus:border-primary focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-on-surface-variant">
                      Commission Type
                    </span>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="bg-surface-container-lowest border border-outline-variant px-3 py-2.5 font-body text-[14px] text-on-surface focus:border-primary focus:outline-none"
                    >
                      {SERVICES.map((item) => (
                        <option key={item.index} value={item.title}>
                          {item.title}
                        </option>
                      ))}
                      <option value="Archival Print Purchase">Archival Print Purchase</option>
                    </select>
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-on-surface-variant">
                      Estimated Budget
                    </span>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="bg-surface-container-lowest border border-outline-variant px-3 py-2.5 font-body text-[14px] text-on-surface focus:border-primary focus:outline-none"
                    >
                      {BUDGET_RANGES.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-on-surface-variant">
                    Target Shoot Window / Location
                  </span>
                  <input
                    type="text"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    placeholder="March 2027 · Paris or Milan"
                    className="bg-surface-container-lowest border border-outline-variant px-3 py-2.5 font-body text-[14px] text-on-surface focus:border-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-on-surface-variant">
                    Project Overview *
                  </span>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share concept details, publication or brand context, deliverables, and print requirements..."
                    className="bg-surface-container-lowest border border-outline-variant px-3 py-2.5 font-body text-[14px] text-on-surface focus:border-primary focus:outline-none resize-y"
                  />
                </label>

                {error && (
                  <p role="alert" className="font-body text-[13px] text-error">
                    {error}
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="font-mono text-[11px] text-on-surface-variant">
                    Studio replies within two business days.
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3 font-label text-[12px] font-medium uppercase tracking-[0.12em] text-on-primary bg-primary hover:bg-accent transition-colors duration-200 cursor-pointer shrink-0"
                  >
                    Save Commission Brief
                  </button>
                </div>
              </form>
            )
          ) : savedBriefs.length === 0 ? (
            <div className="py-12 text-center flex flex-col items-center gap-3">
              <p className="font-headline text-xl text-on-surface">No saved briefs yet</p>
              <p className="font-body text-[13px] text-on-surface-variant max-w-sm">
                Commission inquiries you submit are kept locally in your browser so you can review
                or reference them anytime.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-outline-variant">
              {savedBriefs.map((brief) => (
                <li key={brief.id} className="py-4 flex flex-col gap-2">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-accent">
                        {brief.submittedAt} · {brief.budget}
                      </p>
                      <h4 className="font-headline text-[19px] text-on-surface pt-0.5">
                        {brief.service}
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteBrief(brief.id)}
                      aria-label={`Remove brief from ${brief.name}`}
                      className="p-1.5 text-on-surface-variant hover:text-error transition-colors cursor-pointer"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                  <p className="font-body text-[13px] text-on-surface-variant text-pretty">
                    {brief.message}
                  </p>
                  <p className="font-mono text-[11px] text-on-surface-variant">
                    {brief.name} ({brief.email}) · {brief.timeline}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
