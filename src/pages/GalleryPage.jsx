import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { galleryImages } from "../data/siteData";

const tags = ["All", ...new Set(galleryImages.map((g) => g.tag))];

export default function GalleryPage() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(null);

  const images = filter === "All" ? galleryImages : galleryImages.filter((g) => g.tag === filter);

  const openAt = (idx) => setActive(idx);
  const close = () => setActive(null);
  const next = () => setActive((a) => (a + 1) % images.length);
  const prev = () => setActive((a) => (a - 1 + images.length) % images.length);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-canvas">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading eyebrow="Gallery" title="A look inside Saffron House." align="left" />

        <div className="flex gap-2 mb-8 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                filter === t ? "bg-chili text-cream border-chili" : "border-ink/10 text-ink/60 hover:border-chili hover:text-chili"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 [column-fill:_balance]">
          {images.map((img, i) => (
            <motion.button
              key={img.src + i}
              onClick={() => openAt(i)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: (i % 8) * 0.05 }}
              className="relative mb-4 w-full rounded-2xl overflow-hidden group block break-inside-avoid"
              style={{ aspectRatio: `1 / ${img.h}` }}
            >
              <img src={img.src} alt={img.tag} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/30 transition-colors flex items-end p-3">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity text-cream text-xs font-semibold glass px-2 py-1 rounded-full">{img.tag}</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-ink/95 flex items-center justify-center p-6"
            onClick={close}
          >
            <button className="absolute top-6 right-6 text-cream hover:text-turmeric" onClick={close} aria-label="Close">
              <X size={28} />
            </button>
            <button
              className="absolute left-4 md:left-8 text-cream hover:text-turmeric"
              onClick={(e) => { e.stopPropagation(); prev(); }}
              aria-label="Previous image"
            >
              <ChevronLeft size={32} />
            </button>
            <motion.img
              key={active}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              src={images[active].src}
              alt={images[active].tag}
              className="max-h-[80vh] max-w-full rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              className="absolute right-4 md:right-8 text-cream hover:text-turmeric"
              onClick={(e) => { e.stopPropagation(); next(); }}
              aria-label="Next image"
            >
              <ChevronRight size={32} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
