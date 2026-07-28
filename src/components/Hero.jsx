import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import { motion } from "framer-motion";
import { Star, Clock, ChevronRight, CalendarCheck } from "lucide-react";
import { Link } from "react-router-dom";
import StatCounter from "./StatCounter";
import { stats } from "../data/siteData";

const slides = [
  { img: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1400&q=80", tag: "Signature" },
  { img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80", tag: "Smoke-Roasted" },
  { img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80", tag: "Breakfast Favourite" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-24 sm:pt-28 pb-12 sm:pb-16 overflow-hidden bg-gradient-to-b from-cream via-cream to-canvas">
      {/* animated background blobs */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-72 h-72 sm:w-[28rem] sm:h-[28rem] bg-chili/10 rounded-full blur-3xl animate-pulse" />
      <div className="pointer-events-none absolute top-40 -right-20 w-56 h-56 sm:w-96 sm:h-96 bg-turmeric/15 rounded-full blur-3xl animate-pulse [animation-delay:1s]" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 w-48 h-48 sm:w-72 sm:h-72 bg-curry/10 rounded-full blur-3xl animate-pulse [animation-delay:2s]" />


      <div className="relative max-w-7xl mx-auto px-4 sm:px-5 md:px-8 grid lg:grid-cols-2 gap-8 sm:gap-12 items-center w-full">
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex items-center justify-center lg:justify-start gap-2 mb-4 sm:mb-5"
          >
            <div className="flex items-center gap-1 bg-white shadow-sm rounded-full px-3 py-1.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} className="fill-turmeric text-turmeric sm:hidden" />
              ))}
              {[...Array(5)].map((_, i) => (
                <Star key={`d-${i}`} size={13} className="fill-turmeric text-turmeric hidden sm:block" />
              ))}
              <span className="text-[11px] sm:text-xs font-semibold text-ink/70 ml-1">4.8 · Google Reviews</span>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-xl sm:text-2xl text-chili mb-1"
          >
            രുചി റസ്റ്റോറൻ്റ്
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.05] sm:leading-[1.02] text-ink"
          >
            Ruchi<span className="text-chili">.</span>
            <br />
            Taste of <span className="italic font-normal">Mavoor.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-5 sm:mt-6 text-ink/60 text-base sm:text-lg max-w-md mx-auto lg:mx-0"
          >
            Slow-cooked biriyani, smoke-roasted mandi, and Kerala classics —
            served fresh, every single day from 6 AM to 10 PM.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-7 sm:mt-8 flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-3"
          >
            <Link
              to="/contact"
              className="group px-6 py-3 sm:py-3.5 rounded-full bg-chili text-cream font-semibold shadow-lg shadow-chili/25 hover:shadow-xl hover:shadow-chili/30 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              <CalendarCheck size={18} /> Reserve Table
            </Link>
            <a
              href="https://wa.me/919747266296"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 sm:py-3.5 rounded-full bg-curry text-white font-semibold shadow-lg shadow-curry/20 hover:-translate-y-0.5 transition-all text-center w-full sm:w-auto"
            >
              Order on WhatsApp
            </a>
            <Link
              to="/menu"
              className="px-6 py-3 sm:py-3.5 rounded-full border-2 border-ink/10 text-ink font-semibold hover:border-chili hover:text-chili transition-all flex items-center justify-center gap-1 w-full sm:w-auto"
            >
              View Menu <ChevronRight size={16} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-7 sm:mt-8 flex items-center justify-center lg:justify-start gap-2 text-sm text-ink/50"
          >
            <Clock size={16} className="text-curry" />
            Open daily · 6:00 AM – 10:00 PM
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="hidden lg:block relative mt-2 lg:mt-0"
        >
          <div className="relative rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/5] sm:aspect-square">
            <Swiper
              modules={[Autoplay, EffectFade]}
              effect="fade"
              autoplay={{ delay: 3200, disableOnInteraction: false }}
              loop
              className="w-full h-full"
            >
              {slides.map((s, i) => (
                <SwiperSlide key={i}>
                  <div className="relative w-full h-full">
                    <img src={s.img} alt={s.tag} className="w-full h-full object-cover" loading={i === 0 ? "eager" : "lazy"} />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                    <span className="absolute bottom-4 sm:bottom-5 left-4 sm:left-5 glass px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-cream text-[11px] sm:text-xs font-mono-price tracking-wide">
                      {s.tag}
                    </span>
                    {/* steam */}
                    <div className="absolute left-1/2 bottom-1/2">
                      <span className="steam" style={{ left: "-10px", animationDelay: "0s" }} />
                      <span className="steam" style={{ left: "5px", animationDelay: "1s" }} />
                      <span className="steam" style={{ left: "20px", animationDelay: "2s" }} />
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <div className="absolute -bottom-5 -left-4 sm:-bottom-6 sm:-left-6 glass rounded-2xl p-3 sm:p-4 shadow-xl hidden sm:block">
            <p className="font-display text-xl sm:text-2xl text-chili font-semibold">12+</p>
            <p className="text-xs text-ink/50">Years serving Mavoor</p>
          </div>
        </motion.div>
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-5 md:px-8 mt-14 sm:mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 w-full">
        {stats.map((s) => (
          <StatCounter key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
        ))}
      </div>
    </section>
  );
}