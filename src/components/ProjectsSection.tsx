import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  X,
} from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

function ArchitectureMiniDiagram({
  project,
  compact = false,
}: {
  project: ProjectItem;
  compact?: boolean;
}) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-white/[0.07] bg-[#050507]/85 p-3">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 cyber-grid-pattern opacity-45"
      />
      {compact ? (
        <div className="relative z-10 grid grid-cols-2 gap-2">
          {project.architectureFlow.map((node, idx) => (
            <div
              key={node.label}
              className={`rounded-lg border px-2.5 py-2 backdrop-blur-sm ${
                node.tone === 'violet'
                  ? 'border-[#7B61FF]/40 bg-[#7B61FF]/10'
                  : 'border-[#00F0FF]/30 bg-[#00F0FF]/[0.06]'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[10px] font-semibold text-[#F4F4F6] whitespace-nowrap">
                  {node.label}
                </span>
                <span className="font-mono text-[9px] text-[#8A8F98]/80">
                  0{idx + 1}
                </span>
              </div>
              <div className="mt-0.5 font-mono text-[9.5px] text-[#8A8F98] whitespace-nowrap">
                {node.sublabel}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="relative z-10 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-1.5">
          {project.architectureFlow.map((node, idx) => (
            <div
              key={node.label}
              className="flex flex-1 items-center gap-1.5 min-w-0"
            >
              <div
                className={`w-full rounded-lg border px-2.5 py-2.5 text-center backdrop-blur-sm ${
                  node.tone === 'violet'
                    ? 'border-[#7B61FF]/40 bg-[#7B61FF]/10'
                    : 'border-[#00F0FF]/30 bg-[#00F0FF]/[0.06]'
                }`}
              >
                <div className="font-mono text-[10.5px] font-semibold text-[#F4F4F6] whitespace-nowrap">
                  {node.label}
                </div>
                <div className="mt-0.5 font-mono text-[9.5px] text-[#8A8F98] whitespace-nowrap">
                  {node.sublabel}
                </div>
              </div>
              {idx < project.architectureFlow.length - 1 && (
                <ArrowRight className="hidden h-3 w-3 shrink-0 text-white/30 sm:block" />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function ProjectsSection() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    if (selected) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected]);

  return (
    <section id="projects" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="font-mono text-xs tracking-[0.16em] text-[#00F0FF]">
          // 03. FEATURED SYSTEMS
        </p>
        <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#F4F4F6] sm:text-4xl">
          Selected Case Studies
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#8A8F98] sm:text-base">
          Select any platform card to open its full architectural breakdown, design flow, and engineering outcomes.
        </p>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {PROJECTS.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="h-full"
          >
            <SpotlightCard
              as="article"
              accent={project.accent}
              onClick={() => setSelected(project)}
              className="h-full hover:-translate-y-1"
            >
              <div className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10.5px] tracking-widest text-[#8A8F98]">
                      {project.code}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                        project.accent === 'violet'
                          ? 'border-[#7B61FF]/40 bg-[#7B61FF]/12 text-[#C7B9FF]'
                          : 'border-[#00F0FF]/35 bg-[#00F0FF]/10 text-[#00F0FF]'
                      }`}
                    >
                      {project.category}
                    </span>
                  </div>

                  {/* Mini Architecture Preview */}
                  <div className="mt-4">
                    <ArchitectureMiniDiagram project={project} compact />
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-[#F4F4F6] transition-colors group-hover:text-[#00F0FF]">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-[#B4A3FF]">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#8A8F98]">
                    {project.overview}
                  </p>
                </div>

                <div className="mt-6 space-y-4">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 6).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/[0.08] bg-[#050507]/75 px-2 py-0.5 font-mono text-[10.5px] text-[#C8CCD4]"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 6 && (
                      <span className="rounded-md border border-white/[0.08] bg-[#050507]/75 px-2 py-0.5 font-mono text-[10.5px] text-[#8A8F98]">
                        +{project.tags.length - 6}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between border-t border-white/[0.06] pt-4 font-mono text-[11px] text-[#F4F4F6]">
                    <span>Inspect Architecture</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.03] transition-all duration-300 group-hover:border-[#00F0FF]/50 group-hover:text-[#00F0FF]">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>

      {/* Expandable Case Study Drawer / Modal (portaled above sticky Navbar) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selected && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelected(null)}
                className="fixed inset-0 z-[100] flex justify-end bg-black/75 backdrop-blur-md"
              >
                <motion.aside
                  role="dialog"
                  aria-modal="true"
                  aria-label={`${selected.title} case study details`}
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-white/[0.1] bg-[#080A0F]/95 p-6 shadow-[-24px_0_80px_rgba(0,0,0,0.85)] backdrop-blur-2xl sm:p-8"
                >
                  {/* Top Bar */}
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
                    <div className="flex items-center gap-2 font-mono text-xs text-[#00F0FF]">
                      <Layers className="h-4 w-4 text-[#7B61FF]" />
                      <span>{selected.code}</span>
                      <span className="text-[#8A8F98]">·</span>
                      <span className="text-[#8A8F98]">{selected.category}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelected(null)}
                      aria-label="Close case study drawer"
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.04] text-[#F4F4F6] transition-colors hover:border-[#00F0FF]/50 hover:text-[#00F0FF]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Drawer Body */}
                  <div className="mt-6 space-y-7">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#F4F4F6] sm:text-3xl">
                        {selected.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-[#B4A3FF]">
                        {selected.subtitle}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[#A3A8B2]">
                        {selected.overview}
                      </p>
                    </div>

                    {/* System Flow */}
                    <div>
                      <h4 className="mb-3 font-mono text-[11px] tracking-[0.14em] text-[#00F0FF]">
                        SYSTEM ARCHITECTURE FLOW
                      </h4>
                      <ArchitectureMiniDiagram project={selected} />
                    </div>

                    {/* Challenge */}
                    <div className="rounded-xl border border-white/[0.07] bg-[#0C0E14]/90 p-5">
                      <h4 className="font-mono text-[11px] tracking-[0.14em] text-[#8A8F98]">
                        ENGINEERING CHALLENGE
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#D4D7DD]">
                        {selected.challenge}
                      </p>
                    </div>

                    {/* Implementation */}
                    <div>
                      <h4 className="font-mono text-[11px] tracking-[0.14em] text-[#00F0FF]">
                        IMPLEMENTATION DETAILS
                      </h4>
                      <ul className="mt-3 space-y-2.5">
                        {selected.solution.map((step) => (
                          <li
                            key={step}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[#C8CCD4]"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7B61FF]" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Outcomes */}
                    <div>
                      <h4 className="font-mono text-[11px] tracking-[0.14em] text-[#B4A3FF]">
                        KEY OUTCOMES
                      </h4>
                      <div className="mt-3 space-y-2">
                        {selected.outcomes.map((outcome) => (
                          <div
                            key={outcome}
                            className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3 text-sm text-[#E4E6EB]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00F0FF]" />
                            <span>{outcome}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Stack Pills */}
                    <div>
                      <h4 className="font-mono text-[11px] tracking-[0.14em] text-[#8A8F98]">
                        TECHNOLOGY STACK
                      </h4>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {selected.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-white/[0.1] bg-[#0C0E14] px-2.5 py-1 font-mono text-[11px] text-[#F4F4F6]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.aside>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
