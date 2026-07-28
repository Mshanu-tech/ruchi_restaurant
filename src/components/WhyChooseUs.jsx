import { motion } from "framer-motion";
import { Leaf, Sparkle, Zap, Wallet, ShieldCheck, ChefHat, Users, ParkingCircle } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { whyChooseUs } from "../data/siteData";

const icons = [Leaf, Sparkle, Zap, Wallet, ShieldCheck, ChefHat, Users, ParkingCircle];

export default function WhyChooseUs() {
  return (
    <section className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading eyebrow="Why Choose Us" title="Eight reasons regulars never look elsewhere." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {whyChooseUs.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: (i % 4) * 0.08 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl p-6 shadow-[0_6px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.08)] transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-chili/10 text-chili flex items-center justify-center mb-4">
                  <Icon size={20} />
                </div>
                <h3 className="font-semibold mb-1.5">{item.title}</h3>
                <p className="text-xs text-ink/55 leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
