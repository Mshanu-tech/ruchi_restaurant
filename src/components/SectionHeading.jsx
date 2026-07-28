import { motion } from "framer-motion";

export default function SectionHeading({ eyebrow, title, subtitle, align = "center", light = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""} mb-12 md:mb-16`}
    >
      {eyebrow && (
        <span className={`inline-block font-mono-price text-xs tracking-[0.25em] uppercase mb-3 px-3 py-1 rounded-full border ${light ? "border-white/20 text-turmeric" : "border-chili/20 text-chili bg-chili/5"}`}>
          {eyebrow}
        </span>
      )}
      <h2 className={`font-display text-3xl md:text-5xl font-semibold leading-tight ${light ? "text-cream" : "text-ink"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base md:text-lg ${light ? "text-cream/70" : "text-ink/60"}`}>{subtitle}</p>
      )}
    </motion.div>
  );
}
