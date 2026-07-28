import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { PartyPopper, ArrowRight } from "lucide-react";

export default function CateringTeaser() {
  return (
    <section className="py-20 md:py-28 px-5 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        className="max-w-7xl mx-auto rounded-[2.5rem] bg-gradient-to-br from-turmeric via-turmeric to-chili relative overflow-hidden p-10 md:p-16 text-center"
      >
        <div className="absolute -top-10 -right-10 w-56 h-56 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute -bottom-10 -left-10 w-56 h-56 bg-white/10 rounded-full blur-2xl" />
        <PartyPopper className="mx-auto mb-4 text-white" size={36} />
        <h2 className="font-display text-3xl md:text-5xl font-semibold text-white max-w-2xl mx-auto">
          Planning a wedding, birthday, or office event?
        </h2>
        <p className="text-white/85 mt-4 max-w-xl mx-auto">
          Our catering wing handles everything from 50-guest birthdays to 1000-guest weddings — same kitchen, same taste.
        </p>
        <Link
          to="/catering"
          className="inline-flex items-center gap-2 mt-8 px-7 py-3.5 rounded-full bg-ink text-cream font-semibold hover:-translate-y-0.5 transition-transform shadow-xl"
        >
          Explore Catering <ArrowRight size={16} />
        </Link>
      </motion.div>
    </section>
  );
}
