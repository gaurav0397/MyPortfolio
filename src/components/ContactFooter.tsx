import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';
import { SpotlightCard } from './SpotlightCard';

interface ContactFooterProps {
  copied: boolean;
  onCopyEmail: () => void;
}

export function ContactFooter({ copied, onCopyEmail }: ContactFooterProps) {
  return (
    <footer id="contact" className="mx-auto max-w-7xl px-5 pb-14 pt-16 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <SpotlightCard accent="mixed">
          <div className="relative overflow-hidden p-5 sm:p-8 lg:p-12">
            {/* Subtle corner glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#7B61FF]/20 blur-[90px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#00F0FF]/12 blur-[90px]"
            />

            <div className="relative z-10 grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:items-center">
              <div className="min-w-0 lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#00F0FF]/25 bg-[#00F0FF]/[0.06] px-3 py-1 font-mono text-[10.5px] tracking-wider text-[#00F0FF]">
                  <Terminal className="h-3.5 w-3.5 shrink-0" />
                  <span>// OPEN FOR COLLABORATION</span>
                </div>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F4F4F6] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
                  Let&apos;s Build Something{' '}
                  <span className="text-gradient-accent">Intelligent.</span>
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#8A8F98] sm:text-base">
                  Whether you&apos;re architecting distributed .NET platforms, modernizing cloud-native infrastructure on Azure &amp; AWS, or integrating LLMs, RAG, and MCP agents — let&apos;s connect.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                  <MagneticButton
                    onClick={onCopyEmail}
                    wrapperClassName="w-full sm:w-auto"
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#00F0FF] to-[#63E6FF] px-5 py-3 text-sm font-semibold text-[#050507] shadow-[0_0_26px_-6px_rgba(0,240,255,0.55)] transition-all hover:shadow-[0_0_36px_-4px_rgba(0,240,255,0.78)] sm:w-auto"
                  >
                    {copied ? <Check className="h-4 w-4 shrink-0" /> : <Copy className="h-4 w-4 shrink-0" />}
                    <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
                  </MagneticButton>

                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex w-full min-w-0 items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-[#050507]/80 px-4 py-3 font-mono text-xs text-[#F4F4F6] transition-colors hover:border-[#7B61FF]/55 hover:text-[#00F0FF] sm:w-auto sm:px-5"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#7B61FF]" />
                    <span className="truncate">{PROFILE.email}</span>
                  </a>
                </div>
              </div>

              {/* Terminal Social Endpoints */}
              <div className="min-w-0 space-y-3 lg:col-span-5">
                <p className="font-mono text-[10.5px] tracking-[0.14em] text-[#8A8F98]">
                  $ ENDPOINTS --LIST
                </p>
                {[
                  {
                    label: 'LinkedIn',
                    handle: PROFILE.linkedinLabel,
                    href: PROFILE.linkedin,
                    icon: Linkedin,
                  },
                  {
                    label: 'GitHub',
                    handle: PROFILE.githubLabel,
                    href: PROFILE.github,
                    icon: Github,
                  },
                  {
                    label: 'Direct Mail',
                    handle: PROFILE.email,
                    href: `mailto:${PROFILE.email}`,
                    icon: Mail,
                  },
                ].map(({ label, handle, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noreferrer' : undefined}
                    className="group flex w-full min-w-0 items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#050507]/75 px-3.5 py-3.5 transition-all duration-200 hover:border-[#00F0FF]/45 hover:bg-white/[0.04] sm:px-4"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0C0E14] text-[#8A8F98] transition-colors group-hover:border-[#00F0FF]/40 group-hover:text-[#00F0FF]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-medium text-[#F4F4F6]">{label}</div>
                        <div className="truncate font-mono text-[11px] text-[#8A8F98]">
                          {handle}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8A8F98] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#00F0FF]" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>

      {/* Bottom Copyright Line */}
      <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 text-center font-mono text-[11px] text-[#8A8F98] sm:flex-row sm:text-left">
        <span>© {new Date().getFullYear()} {PROFILE.name}. Engineered with React, Tailwind &amp; Framer Motion.</span>
        <span className="inline-flex items-center justify-center gap-1.5 sm:justify-end">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#00F0FF]" />
          <span>{PROFILE.fullLocation} · BUILD v2.6</span>
        </span>
      </div>
    </footer>
  );
}
