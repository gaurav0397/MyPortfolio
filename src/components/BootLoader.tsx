import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function BootLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 680);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="boot-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#050507]"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-2.5 font-mono text-xs tracking-[0.22em] text-[#F4F4F6]"
            >
              <span className="inline-block h-2 w-2 rounded-full bg-[#00F0FF] shadow-[0_0_12px_#00F0FF]" />
              <span>GAURAV.JAISWAL // INIT</span>
            </motion.div>

            <div className="h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.56, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#00F0FF] to-[#7B61FF]"
              />
            </div>

            <span className="font-mono text-[10px] tracking-[0.18em] text-[#8A8F98]">
              LOADING .NET · CLOUD · AI MODULES
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
