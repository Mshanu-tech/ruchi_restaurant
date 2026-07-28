import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

export default function StatCounter({ value, suffix = "", label, light = false }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1600;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.floor(eased * value));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, value]);

  return (
    <div ref={ref} className="text-center">
      <p className={`font-display text-3xl md:text-5xl font-semibold ${light ? "text-cream" : "text-ink"}`}>
        {display.toLocaleString("en-IN")}
        <span className="text-turmeric">{suffix}</span>
      </p>
      <p className={`mt-1 text-xs md:text-sm uppercase tracking-wider font-mono-price ${light ? "text-cream/60" : "text-ink/50"}`}>
        {label}
      </p>
    </div>
  );
}
