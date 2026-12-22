import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info } from 'lucide-react';

interface ToastProps {
  message: string | null;
  tone?: 'success' | 'info';
}

export function Toast({ message, tone = 'success' }: ToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-12 left-1/2 z-[120] -translate-x-1/2"
        >
          <div className="flex items-center gap-2.5 rounded-full border border-[#00F0FF]/35 bg-[#0C0E14]/95 px-4 py-2.5 text-sm font-medium text-[#F4F4F6] shadow-[0_0_28px_-6px_rgba(0,240,255,0.45)] backdrop-blur-xl">
            {tone === 'success' ? (
              <CheckCircle2 className="h-4 w-4 text-[#00F0FF]" />
            ) : (
              <Info className="h-4 w-4 text-[#7B61FF]" />
            )}
            <span className="whitespace-nowrap">{message}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
