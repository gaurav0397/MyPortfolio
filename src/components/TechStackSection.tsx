import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Cloud, Code2, Cpu, Database, Sparkles, Wrench } from 'lucide-react';
import { TECH_CATEGORIES } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

const CATEGORY_ICONS = {
  ai: Sparkles,
  backend: Code2,
  cloud: Cloud,
  data: Database,
  frontend: Wrench,
} as const;

export function TechStackSection() {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const tabs = [
    { id: 'all', label: 'All Capabilities' },
    ...TECH_CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
  ];

  const visibleCategories =
    activeFilter === 'all'
      ? TECH_CATEGORIES
      : TECH_CATEGORIES.filter((c) => c.id === activeFilter);

  return (
    <section id="stack" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
      >
        <div>
          <p className="font-mono text-xs tracking-[0.16em] text-[#00F0FF]">
            // 01. CAPABILITIES &amp; ARCHITECTURE
          </p>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#F4F4F6] sm:text-4xl">
            Interactive Tech Stack
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#8A8F98] sm:text-base">
            Engineered across enterprise .NET foundations, dual-cloud infrastructure, and production Generative AI systems.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-1.5 rounded-xl border border-white/[0.08] bg-[#0C0E14]/80 p-1.5 backdrop-blur-md">
          {tabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`relative rounded-lg px-3 py-1.5 font-mono text-[11px] transition-colors ${
                  isActive ? 'text-[#F4F4F6]' : 'text-[#8A8F98] hover:text-[#F4F4F6]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="stack-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className={`absolute inset-0 rounded-lg border ${
                      tab.id === 'ai'
                        ? 'border-[#7B61FF]/55 bg-[#7B61FF]/18'
                        : 'border-[#00F0FF]/40 bg-white/[0.07]'
                    }`}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Bento Grid */}
      <motion.div
        layout
        className={`mt-10 grid grid-cols-1 gap-5 ${
          activeFilter === 'all' ? 'lg:grid-cols-12' : 'lg:grid-cols-1'
        }`}
      >
        <AnimatePresence mode="popLayout">
          {visibleCategories.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id as keyof typeof CATEGORY_ICONS] ?? Cpu;
            const isFeatured = Boolean(cat.featured);
            return (
              <motion.div
                key={cat.id}
                layout
                initial={{ opacity: 0, scale: 0.97, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className={activeFilter === 'all' ? cat.spanClass : 'col-span-1'}
              >
                <SpotlightCard
                  accent={cat.accent}
                  className={`h-full ${
                    isFeatured
                      ? 'shadow-[0_0_48px_-14px_rgba(123,97,255,0.42)]'
                      : ''
                  }`}
                >
                  <div
                    className={`relative flex h-full flex-col justify-between p-6 ${
                      isFeatured
                        ? 'bg-gradient-to-br from-[#7B61FF]/[0.11] via-transparent to-[#00F0FF]/[0.04]'
                        : ''
                    }`}
                  >
                    {/* Header */}
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                              isFeatured
                                ? 'border-[#7B61FF]/45 bg-[#7B61FF]/15 text-[#B4A3FF] shadow-[0_0_20px_-4px_rgba(123,97,255,0.6)]'
                                : 'border-white/[0.1] bg-white/[0.04] text-[#00F0FF]'
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                          </span>
                          <div>
                            <h3 className="font-display text-lg font-semibold text-[#F4F4F6]">
                              {cat.title}
                            </h3>
                            <p className="font-mono text-[10.5px] tracking-wider text-[#8A8F98]">
                              {cat.code}
                            </p>
                          </div>
                        </div>

                        {isFeatured && (
                          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#7B61FF]/45 bg-[#7B61FF]/15 px-2.5 py-1 font-mono text-[10px] tracking-wider text-[#C7B9FF]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#7B61FF] animate-pulse" />
                            SPECIALTY
                          </span>
                        )}
                      </div>

                      <p className="mt-4 text-sm text-[#8A8F98]">{cat.tagline}</p>
                    </div>

                    {/* Skill Pills */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {cat.skills.map((skill) => (
                        <span
                          key={skill}
                          className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11.5px] transition-all duration-200 ${
                            isFeatured
                              ? 'border-[#7B61FF]/25 bg-[#0C0E14]/90 text-[#EDE9FE] hover:border-[#7B61FF]/65 hover:bg-[#7B61FF]/15 hover:shadow-[0_0_16px_-4px_rgba(123,97,255,0.5)]'
                              : 'border-white/[0.08] bg-[#050507]/70 text-[#D4D7DD] hover:border-[#00F0FF]/45 hover:bg-[#00F0FF]/[0.08] hover:text-[#00F0FF]'
                          }`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
