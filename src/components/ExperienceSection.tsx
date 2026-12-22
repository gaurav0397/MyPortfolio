import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { Building2, ChevronDown, MapPin, TerminalSquare } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

export function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [expandedId, setExpandedId] = useState<string>(EXPERIENCE[0].id);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="font-mono text-xs tracking-[0.16em] text-[#00F0FF]">
          // 02. CAREER TRAJECTORY
        </p>
        <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#F4F4F6] sm:text-4xl">
          Experience Timeline
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#8A8F98] sm:text-base">
          Hover or select any node to inspect architectural focus areas and engineering deliverables.
        </p>
      </motion.div>

      <div ref={containerRef} className="relative mt-12 pl-7 sm:pl-12">
        {/* Static track line */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-[11px] top-2 w-px bg-white/[0.09] sm:left-[15px]"
        />
        {/* Animated glowing progress line */}
        <motion.div
          aria-hidden="true"
          style={{ scaleY: lineScale, transformOrigin: 'top' }}
          className="absolute bottom-2 left-[11px] top-2 w-px bg-gradient-to-b from-[#00F0FF] via-[#7B61FF] to-[#00F0FF] shadow-[0_0_12px_rgba(0,240,255,0.6)] sm:left-[15px]"
        />

        <div className="space-y-6">
          {EXPERIENCE.map((item, idx) => {
            const isExpanded = expandedId === item.id;
            const nodeColor =
              item.accent === 'violet'
                ? 'border-[#7B61FF] shadow-[0_0_16px_rgba(123,97,255,0.7)]'
                : 'border-[#00F0FF] shadow-[0_0_16px_rgba(0,240,255,0.7)]';

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
                onMouseEnter={() => setExpandedId(item.id)}
              >
                {/* Timeline Node */}
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? '' : item.id)}
                  aria-label={`Toggle details for ${item.company}`}
                  className={`absolute -left-[25px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 bg-[#050507] transition-all duration-300 sm:-left-[39px] sm:h-5 sm:w-5 ${
                    isExpanded ? nodeColor : 'border-white/30'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-colors ${
                      isExpanded
                        ? item.accent === 'violet'
                          ? 'bg-[#7B61FF]'
                          : 'bg-[#00F0FF]'
                        : 'bg-white/30'
                    }`}
                  />
                </button>

                <SpotlightCard
                  accent={item.accent}
                  className="transition-transform duration-300"
                >
                  <div className="p-6">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? '' : item.id)}
                      className="flex w-full flex-col justify-between gap-4 text-left sm:flex-row sm:items-start"
                      aria-expanded={isExpanded}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-display text-xl font-semibold text-[#F4F4F6]">
                            {item.role}
                          </h3>
                          {item.status && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00F0FF]/35 bg-[#00F0FF]/10 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-[#00F0FF]">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#00F0FF] animate-pulse" />
                              {item.status}
                            </span>
                          )}
                        </div>

                        <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#8A8F98]">
                          <span className="inline-flex items-center gap-1.5 font-medium text-[#D4D7DD]">
                            <Building2 className="h-3.5 w-3.5 text-[#00F0FF]" />
                            {item.company}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5 text-[#7B61FF]" />
                            {item.location}
                          </span>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        <span className="rounded-lg border border-white/[0.08] bg-[#050507]/80 px-2.5 py-1 font-mono text-[11px] text-[#00F0FF]">
                          {item.period}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 text-[#8A8F98] transition-transform duration-300 ${
                            isExpanded ? 'rotate-180 text-[#00F0FF]' : ''
                          }`}
                        />
                      </div>
                    </button>

                    {/* Core bullets */}
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#A3A8B2]">
                      {item.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00F0FF]/70" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Expandable technical details */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="mt-5 rounded-xl border border-white/[0.07] bg-[#050507]/65 p-4">
                            <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-[#B4A3FF]">
                              <TerminalSquare className="h-3.5 w-3.5" />
                              <span>TECHNICAL &amp; ARCHITECTURE FOCUS</span>
                            </div>
                            <p className="mt-2 text-xs leading-relaxed text-[#8A8F98]">
                              {item.summary}
                            </p>
                            <div className="mt-3 grid gap-2 sm:grid-cols-3">
                              {item.architectureFocus.map((focus) => (
                                <div
                                  key={focus}
                                  className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-2.5 text-xs text-[#D4D7DD]"
                                >
                                  {focus}
                                </div>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Tech tags */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[10.5px] text-[#8A8F98]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
