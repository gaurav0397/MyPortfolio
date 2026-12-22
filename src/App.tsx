import { useCallback, useEffect, useState } from 'react';
import { AmbientBackground } from './components/AmbientBackground';
import { BootLoader } from './components/BootLoader';
import { CommandPalette } from './components/CommandPalette';
import { ContactFooter } from './components/ContactFooter';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { MetricsBar } from './components/MetricsBar';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { TechStackSection } from './components/TechStackSection';
import { Toast } from './components/Toast';
import { NAV_ITEMS, PROFILE } from './data/portfolio';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<{ message: string; tone: 'success' | 'info' } | null>(null);

  const showToast = useCallback((message: string, tone: 'success' | 'info' = 'success') => {
    setToast({ message, tone });
    window.setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 2600);
  }, []);

  // Scrollspy using IntersectionObserver + bottom-of-page fallback
  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));

    const onScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveSection('contact');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      showToast(`Copied ${PROFILE.email} to clipboard`, 'success');
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      showToast(`Email: ${PROFILE.email}`, 'info');
    }
  }, [showToast]);

  const handleDownloadResume = useCallback(() => {
    const link = document.createElement('a');
    link.href = PROFILE.resumeUrl;
    link.download = PROFILE.resumeFilename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    showToast('Downloading Gaurav_Jaiswal_Resume.html (print-ready)', 'info');
  }, [showToast]);

  return (
    <div className="relative min-h-screen bg-[#050507] text-[#F4F4F6]">
      <BootLoader />
      <AmbientBackground />

      <Navbar
        activeSection={activeSection}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main className="relative z-10">
        <HeroSection onDownloadResume={handleDownloadResume} />
        <MetricsBar />
        <TechStackSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
      </main>

      <div className="relative z-10">
        <ContactFooter copied={copied} onCopyEmail={handleCopyEmail} />
      </div>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onCopyEmail={handleCopyEmail}
        onDownloadResume={handleDownloadResume}
      />

      <Toast message={toast?.message ?? null} tone={toast?.tone} />
    </div>
  );
}
