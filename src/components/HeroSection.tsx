import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { HeroTerminal } from './HeroTerminal';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  onDownloadResume: () => void;
}

export function HeroSection({ onDownloadResume }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl items-center px-5 pb-16 pt-28 sm:px-8 lg:pb-20 lg:pt-32"
    >
      <div className="grid w-full items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Content Column */}
        <div className="lg:col-span-7">
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#0C0E14]/85 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.12em] text-[#00F0FF] backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#7B61FF]" />
            <span>{PROFILE.badge}</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-[#F4F4F6] sm:text-5xl xl:text-[3.75rem]"
          >
            {PROFILE.headlineTop}{' '}
            <span className="text-gradient-accent">{PROFILE.headlineAccent}</span>{' '}
            {PROFILE.headlineBottom}
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-[#8A8F98] sm:text-lg"
          >
            {PROFILE.subheadline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00F0FF] to-[#5FE7FF] px-6 py-3.5 text-sm font-semibold text-[#050507] shadow-[0_0_28px_-6px_rgba(0,240,255,0.55)] transition-all duration-300 hover:shadow-[0_0_38px_-4px_rgba(0,240,255,0.8)]"
            >
              <span>Explore Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              onClick={onDownloadResume}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl border border-[#7B61FF]/45 bg-[#0C0E14]/90 px-6 py-3.5 text-sm font-semibold text-[#F4F4F6] shadow-[0_0_24px_-8px_rgba(123,97,255,0.45)] backdrop-blur-md transition-all duration-300 hover:border-[#00F0FF]/60 hover:text-[#00F0FF] hover:shadow-[0_0_30px_-6px_rgba(0,240,255,0.45)]"
            >
              <Download className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
              <span>Download Resume</span>
            </MagneticButton>
          </motion.div>

          {/* Subtle quick metadata strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.06] pt-6 font-mono text-[11px] text-[#8A8F98]"
          >
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00F0FF]" />
              CLEAN ARCHITECTURE · CQRS · DDD
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7B61FF]" />
              LLM · RAG · MCP · AI AGENTS
            </span>
          </motion.div>
        </div>

        {/* Right Interactive Terminal / Network Card */}
        <div className="lg:col-span-5">
          <HeroTerminal />
        </div>
      </div>
    </section>
  );
}
