import { motion } from 'framer-motion';
import { IMPACT_METRICS } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

export function MetricsBar() {
  return (
    <section aria-label="Impact metrics" className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {IMPACT_METRICS.map((metric, idx) => (
          <motion.div
            key={metric.value}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
          >
            <SpotlightCard accent={metric.accent} className="h-full">
              <div className="flex h-full flex-col justify-between p-5">
                <div className="flex items-center justify-between">
                  <span
                    className={`font-display text-2xl font-bold tracking-tight sm:text-[1.65rem] ${
                      metric.accent === 'violet'
                        ? 'text-[#B4A3FF]'
                        : metric.accent === 'mixed'
                          ? 'text-gradient-accent'
                          : 'text-[#00F0FF]'
                    }`}
                  >
                    {metric.value}
                  </span>
                  <span className="font-mono text-[10px] text-[#8A8F98]/70">
                    0{idx + 1}
                  </span>
                </div>
                <div className="mt-3">
                  <p className="text-sm font-medium text-[#F4F4F6]">{metric.label}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-[#8A8F98]">
                    {metric.sublabel}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
