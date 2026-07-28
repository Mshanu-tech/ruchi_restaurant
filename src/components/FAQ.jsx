import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { faqs } from "../data/siteData";

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="py-24 md:py-32 bg-cream">
      <div className="max-w-3xl mx-auto px-5 md:px-8">
        <SectionHeading eyebrow="FAQ" title="Good to know before you visit." />
        <div className="space-y-3">
          {faqs.map((item, i) => (
            <div key={item.q} className="bg-white rounded-2xl overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.04)]">
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-semibold text-sm md:text-base">{item.q}</span>
                <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="text-chili shrink-0">
                  <Plus size={18} />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6"
                  >
                    <p className="text-sm text-ink/60 pb-5 leading-relaxed">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
