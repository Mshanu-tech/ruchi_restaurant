import { motion } from "framer-motion";
import { Leaf, Target, Eye, ChefHat } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { teamStory, timeline } from "../data/siteData";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading
          eyebrow="Our Story"
          title="Twelve years of one honest recipe."
          subtitle={teamStory.story}
        />

        <div className="grid md:grid-cols-3 gap-6 mb-24">
          {[
            { icon: Target, title: "Mission", text: teamStory.mission, iconWrap: "bg-chili/10 text-chili" },
            { icon: Eye, title: "Vision", text: teamStory.vision, iconWrap: "bg-curry/10 text-curry" },
            { icon: ChefHat, title: "The Chef", text: "Led by Chef Rasheed, 18 years perfecting Malabar biriyani and mandi across Kerala and the Gulf.", iconWrap: "bg-turmeric/10 text-turmeric" },
          ].map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-3xl bg-white p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all"
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${card.iconWrap}`}>
                <card.icon size={22} />
              </div>
              <h3 className="font-display text-xl font-semibold mb-2">{card.title}</h3>
              <p className="text-ink/60 text-sm leading-relaxed">{card.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-2 justify-center mb-10 text-curry">
            <Leaf size={18} />
            <span className="font-mono-price text-xs tracking-[0.2em] uppercase">How we grew</span>
          </div>
          <div className="relative pl-8 md:pl-0">
            <div className="absolute left-[7px] md:left-1/2 top-0 bottom-0 w-px bg-ink/10 md:-translate-x-1/2" />
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5 }}
                className={`relative mb-10 md:w-1/2 ${i % 2 === 0 ? "md:pr-10 md:text-right md:ml-0" : "md:pl-10 md:ml-auto"}`}
              >
                <span
                  className="absolute top-1 w-3.5 h-3.5 rounded-full bg-chili ring-4 ring-chili/15 -left-8 md:left-auto"
                  style={i % 2 === 0 ? { right: -7 } : { left: -39 }}
                />
                <p className="font-mono-price text-chili font-bold text-sm mb-1">{item.year}</p>
                <p className="text-ink/70 text-sm">{item.event}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
