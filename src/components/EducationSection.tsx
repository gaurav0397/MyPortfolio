import { motion } from 'framer-motion';
import { Award, GraduationCap, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

export function EducationSection() {
  return (
    <section id="education" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="font-mono text-xs tracking-[0.16em] text-[#00F0FF]">
          // 04. CREDENTIALS &amp; FOUNDATION
        </p>
        <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#F4F4F6] sm:text-4xl">
          Education &amp; Certifications
        </h2>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Education Column */}
        <div className="space-y-4 lg:col-span-6">
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#8A8F98]">
            <GraduationCap className="h-4 w-4 text-[#00F0FF]" />
            <span>ACADEMIC DEGREES</span>
          </div>

          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <SpotlightCard accent="cyan">
                <div className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-display text-lg font-bold text-[#F4F4F6]">
                        {edu.degree}
                      </span>
                      <span className="font-mono text-[10px] text-[#8A8F98]">
                        {edu.code}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm text-[#D4D7DD]">{edu.institution}, {edu.location}</p>
                    <p className="mt-0.5 text-xs text-[#8A8F98]">{edu.fullName}</p>
                  </div>
                  <span className="w-fit shrink-0 rounded-lg border border-white/[0.08] bg-[#050507]/80 px-2.5 py-1 font-mono text-[11px] text-[#00F0FF]">
                    {edu.period}
                  </span>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Certifications Column (Metallic / Holographic Badge Style) */}
        <div className="space-y-4 lg:col-span-6">
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#8A8F98]">
            <Award className="h-4 w-4 text-[#7B61FF]" />
            <span>VERIFIED CERTIFICATIONS</span>
          </div>

          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <div
                className={`holo-badge group rounded-2xl border p-5 transition-all duration-300 ${
                  cert.accent === 'violet'
                    ? 'border-[#7B61FF]/35 hover:border-[#7B61FF]/70 hover:shadow-[0_0_32px_-8px_rgba(123,97,255,0.5)]'
                    : 'border-[#00F0FF]/30 hover:border-[#00F0FF]/65 hover:shadow-[0_0_32px_-8px_rgba(0,240,255,0.45)]'
                }`}
              >
                <div className="relative z-10 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${
                        cert.accent === 'violet'
                          ? 'border-[#7B61FF]/50 bg-gradient-to-br from-[#7B61FF]/25 to-[#00F0FF]/10 text-[#C7B9FF]'
                          : 'border-[#00F0FF]/45 bg-gradient-to-br from-[#00F0FF]/20 to-[#7B61FF]/15 text-[#00F0FF]'
                      }`}
                    >
                      <ShieldCheck className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.14em] text-[#8A8F98]">
                        {cert.code}
                      </p>
                      <h3 className="mt-0.5 font-display text-base font-semibold text-[#F4F4F6] sm:text-lg">
                        {cert.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#A3A8B2]">
                        {cert.issuer} · {cert.credentialType}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
