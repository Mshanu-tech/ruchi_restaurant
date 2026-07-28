import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Percent, Sparkles } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { offers } from "../data/siteData";

function useCountdown() {
  const [time, setTime] = useState({ h: 0, m: 0, s: 0 });
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const end = new Date();
      end.setHours(22, 0, 0, 0);
      if (end < now) end.setDate(end.getDate() + 1);
      const diff = Math.max(0, end - now);
      setTime({
        h: Math.floor(diff / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function Offers() {
  const { h, m, s } = useCountdown();

  return (
    <section id="offers" className="py-24 md:py-32 bg-ink relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-chili/20 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-turmeric/10 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading
          eyebrow="Special Offers"
          title="Today's deals, before the kitchen closes."
          light
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-14 rounded-3xl bg-gradient-to-r from-chili to-chili-dark p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl shadow-chili/20"
        >
          <div className="flex items-center gap-3 text-cream">
            <Sparkles className="text-turmeric" />
            <div>
              <p className="font-display text-xl md:text-2xl font-semibold">Weekend Family Combo — 20% off</p>
              <p className="text-cream/70 text-sm">Offer ends when today's kitchen closes.</p>
            </div>
          </div>
          <div className="flex gap-3">
            {[["Hrs", h], ["Min", m], ["Sec", s]].map(([label, val]) => (
              <div key={label} className="w-16 text-center bg-ink/30 rounded-xl py-2 font-mono-price">
                <p className="text-2xl text-cream font-bold">{String(val).padStart(2, "0")}</p>
                <p className="text-[10px] text-cream/50 uppercase">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {offers.map((offer, i) => (
            <motion.div
              key={offer.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.1 }}
              className="rounded-3xl glass-dark p-7"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono-price tracking-wider text-turmeric uppercase">{offer.tag}</span>
                <span className="flex items-center gap-1 text-curry font-bold text-sm">
                  <Percent size={14} /> {offer.discount}
                </span>
              </div>
              <h3 className="font-display text-xl text-cream font-semibold mb-2">{offer.title}</h3>
              <p className="text-cream/60 text-sm leading-relaxed">{offer.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
