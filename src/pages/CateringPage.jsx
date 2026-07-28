import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { Cake, Heart, Briefcase, School, PartyPopper, Users2, CheckCircle2 } from "lucide-react";
import SectionHeading from "../components/SectionHeading";

const eventTypes = [
  { icon: Heart, title: "Weddings", desc: "Full-course meals for 100–1500 guests, served or buffet style." },
  { icon: Cake, title: "Birthdays", desc: "Custom menus for kids' parties to milestone celebrations." },
  { icon: Briefcase, title: "Corporate Events", desc: "Working lunches, conferences, and office celebrations." },
  { icon: School, title: "School Functions", desc: "Bulk, budget-friendly meals for school and college events." },
  { icon: PartyPopper, title: "Party Orders", desc: "Same-day party platters — biriyani tubs, snacks, desserts." },
  { icon: Users2, title: "Large Quantity Orders", desc: "500+ plate orders handled by our dedicated catering kitchen." },
];

export default function CateringPage() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();
  const [done, setDone] = useState(false);

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 900));
    setDone(true);
    reset();
    setTimeout(() => setDone(false), 4000);
  };

  const inputClass = (err) =>
    `w-full px-4 py-3 rounded-xl border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-chili/30 ${
      err ? "border-chili" : "border-ink/10 focus:border-chili"
    }`;

  return (
    <div className="pt-32 pb-24 min-h-screen bg-canvas">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading
          eyebrow="Catering"
          title="From family functions to 1000-guest weddings."
          subtitle="Same kitchen, same recipes, scaled to your event."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {eventTypes.map((e, i) => (
            <motion.div
              key={e.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: (i % 3) * 0.1 }}
              className="bg-white rounded-3xl p-7 shadow-[0_8px_24px_rgba(0,0,0,0.05)] hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.1)] transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-chili/10 text-chili flex items-center justify-center mb-4">
                <e.icon size={22} />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2">{e.title}</h3>
              <p className="text-sm text-ink/55 leading-relaxed">{e.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto relative bg-white rounded-3xl p-6 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.06)]">
          <AnimatePresence>
            {done && (
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="absolute inset-0 z-10 bg-white rounded-3xl flex flex-col items-center justify-center text-center p-8"
              >
                <CheckCircle2 size={56} className="text-curry mb-4" />
                <h3 className="font-display text-2xl font-semibold">Request Sent!</h3>
                <p className="text-ink/55 text-sm mt-2">Our catering manager will call you within a few hours with a quote.</p>
              </motion.div>
            )}
          </AnimatePresence>

          <h3 className="font-display text-2xl font-semibold mb-1">Get a Catering Quote</h3>
          <p className="text-ink/50 text-sm mb-6">Tell us about your event and we'll get back with pricing.</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <input placeholder="Full name" className={inputClass(errors.name)} {...register("name", { required: true })} />
              <input placeholder="Phone number" className={inputClass(errors.phone)} {...register("phone", { required: true })} />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <select className={inputClass(errors.type)} {...register("type", { required: true })} defaultValue="">
                <option value="" disabled>Event type</option>
                {eventTypes.map((e) => <option key={e.title} value={e.title}>{e.title}</option>)}
              </select>
              <input type="number" min="1" placeholder="Approx. guest count" className={inputClass(errors.guests)} {...register("guests", { required: true })} />
            </div>
            <input type="date" className={inputClass(errors.date)} {...register("date", { required: true })} />
            <textarea rows={3} placeholder="Tell us more (menu preferences, budget, venue)..." className={inputClass(false)} {...register("notes")} />
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-xl bg-chili text-cream font-semibold shadow-lg shadow-chili/25 hover:-translate-y-0.5 transition-all disabled:opacity-60"
            >
              {isSubmitting ? "Sending..." : "Request Quote"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
