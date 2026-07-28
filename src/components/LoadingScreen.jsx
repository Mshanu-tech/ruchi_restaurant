import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const duration = 1200;
    const tick = () => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) requestAnimationFrame(tick);
      else setTimeout(() => setVisible(false), 250);
    };
    requestAnimationFrame(tick);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ y: "-100%" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink text-cream"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <p className="font-display text-4xl md:text-6xl">Ruchi</p>
            <p className="mt-1 text-turmeric text-lg tracking-[0.3em] uppercase font-mono-price">Restaurant</p>
          </motion.div>
          <div className="mt-10 w-56 h-[2px] bg-white/10 overflow-hidden rounded-full">
            <div
              className="h-full bg-gradient-to-r from-chili to-turmeric transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-3 text-xs text-cream/40 font-mono-price">{progress}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
