import { useCallback, useEffect, useState } from 'react';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InquiryModal, type SavedBrief } from './components/InquiryModal';
import { Philosophy } from './components/Philosophy';
import { ProjectLightbox } from './components/ProjectLightbox';
import { SelectedWorks } from './components/SelectedWorks';
import { Services } from './components/Services';
import type { ProjectItem } from './data/studioData';

const STORAGE_KEY = 'lumen_studio_briefs_v1';

function readStoredBriefs(): SavedBrief[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquirySubject, setInquirySubject] = useState('');
  const [savedBriefs, setSavedBriefs] = useState<SavedBrief[]>(() =>
    typeof window !== 'undefined' ? readStoredBriefs() : []
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedBriefs));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [savedBriefs]);

  const handleOpenInquiry = useCallback((subject = '') => {
    setSelectedProject(null);
    setInquirySubject(subject);
    setInquiryOpen(true);
  }, []);

  const handleCloseInquiry = useCallback(() => {
    setInquiryOpen(false);
    setInquirySubject('');
  }, []);

  const handleSaveBrief = useCallback((brief: SavedBrief) => {
    setSavedBriefs((prev) => [brief, ...prev]);
  }, []);

  const handleDeleteBrief = useCallback((id: string) => {
    setSavedBriefs((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-surface text-on-surface relative">
      {/* Subtle analog film grain overlay matching Stitch artifact */}
      <svg
        className="pointer-events-none fixed inset-0 w-full h-full z-50 opacity-[0.032]"
        aria-hidden="true"
      >
        <filter id="lumen-film-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#lumen-film-grain)" />
      </svg>

      <Header onOpenInquiry={() => handleOpenInquiry()} />

      <main className="flex-1">
        <Hero />
        <SelectedWorks onSelectProject={setSelectedProject} />
        <Philosophy />
        <Services onInquireService={(title) => handleOpenInquiry(title)} />
        <Contact
          onOpenInquiry={() => handleOpenInquiry()}
          savedBriefCount={savedBriefs.length}
        />
      </main>

      <Footer />

      <ProjectLightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigate={(next) => setSelectedProject(next)}
        onInquire={(subject) => handleOpenInquiry(subject)}
      />

      <InquiryModal
        open={inquiryOpen}
        defaultSubject={inquirySubject}
        savedBriefs={savedBriefs}
        onClose={handleCloseInquiry}
        onSaveBrief={handleSaveBrief}
        onDeleteBrief={handleDeleteBrief}
      />
    </div>
  );
}
