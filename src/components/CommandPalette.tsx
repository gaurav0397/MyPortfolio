import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Copy,
  Download,
  FolderGit2,
  Layers,
  Mail,
  Search,
  Sparkles,
  User,
  Briefcase,
  GraduationCap,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onCopyEmail: () => void;
  onDownloadResume: () => void;
}

interface PaletteAction {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: typeof ArrowRight;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onCopyEmail,
  onDownloadResume,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const actions = useMemo<PaletteAction[]>(() => {
    const jump = (id: string) => {
      onClose();
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return [
      { id: 'home', group: 'Navigate', label: 'Hero & Overview', hint: '#home', icon: User, run: () => jump('home') },
      { id: 'stack', group: 'Navigate', label: 'Tech Stack & AI Capabilities', hint: '#stack', icon: Layers, run: () => jump('stack') },
      { id: 'experience', group: 'Navigate', label: 'Experience Timeline', hint: '#experience', icon: Briefcase, run: () => jump('experience') },
      { id: 'projects', group: 'Navigate', label: 'Featured Case Studies', hint: '#projects', icon: FolderGit2, run: () => jump('projects') },
      { id: 'education', group: 'Navigate', label: 'Education & Certifications', hint: '#education', icon: GraduationCap, run: () => jump('education') },
      { id: 'contact', group: 'Navigate', label: 'Contact & Terminal Footer', hint: '#contact', icon: Mail, run: () => jump('contact') },
      {
        id: 'copy-email',
        group: 'Actions',
        label: 'Copy Email Address',
        hint: PROFILE.email,
        icon: Copy,
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'download-resume',
        group: 'Actions',
        label: 'Download Resume',
        hint: 'HTML / Print-to-PDF',
        icon: Download,
        run: () => {
          onDownloadResume();
          onClose();
        },
      },
    ];
  }, [onClose, onCopyEmail, onDownloadResume]);

  const filtered = actions.filter(
    (a) =>
      a.label.toLowerCase().includes(query.toLowerCase()) ||
      a.hint.toLowerCase().includes(query.toLowerCase()) ||
      a.group.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/70 px-4 pt-[14vh] backdrop-blur-md"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0C0E14]/95 shadow-[0_24px_80px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
              <Search className="h-4 w-4 text-[#00F0FF]" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section or run an action..."
                className="w-full bg-transparent text-sm text-[#F4F4F6] placeholder:text-[#8A8F98] focus:outline-none"
              />
              <kbd className="rounded border border-white/[0.12] bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-[#8A8F98]">
                ESC
              </kbd>
            </div>

            <div className="max-h-72 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-8 text-center font-mono text-xs text-[#8A8F98]">
                  No matching commands.
                </div>
              ) : (
                filtered.map((action) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onClick={action.run}
                      className="group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-white/[0.06]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#050507] text-[#8A8F98] transition-colors group-hover:border-[#00F0FF]/40 group-hover:text-[#00F0FF]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <div className="text-sm font-medium text-[#F4F4F6]">
                            {action.label}
                          </div>
                          <div className="font-mono text-[10.5px] text-[#8A8F98]">
                            {action.group}
                          </div>
                        </div>
                      </div>
                      <span className="font-mono text-[11px] text-[#8A8F98] group-hover:text-[#00F0FF]">
                        {action.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.07] bg-[#050507]/60 px-4 py-2 font-mono text-[10px] text-[#8A8F98]">
              <span className="flex items-center gap-1.5">
                <Sparkles className="h-3 w-3 text-[#7B61FF]" />
                Raycast-inspired quick jump
              </span>
              <span>Ctrl / ⌘ + K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
