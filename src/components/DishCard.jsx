import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Flame, Clock, Star } from "lucide-react";

export default function DishCard({ dish, index = 0 }) {
  const [fav, setFav] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.08 }}
      whileHover={{ y: -6 }}
      className="group relative bg-white rounded-3xl overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.12)] transition-shadow"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={dish.image}
          alt={dish.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />

        <span className={`absolute top-3 left-3 w-5 h-5 rounded-sm border-2 flex items-center justify-center ${dish.veg ? "border-curry" : "border-chili"} bg-white`}>
          <span className={`w-2 h-2 rounded-full ${dish.veg ? "bg-curry" : "bg-chili"}`} />
        </span>

        <button
          onClick={() => setFav(!fav)}
          className="absolute top-3 right-3 w-8 h-8 rounded-full glass flex items-center justify-center hover:scale-110 transition-transform"
          aria-label="Add to favourites"
        >
          <Heart size={15} className={fav ? "fill-chili text-chili" : "text-ink"} />
        </button>

        <span className="absolute bottom-3 left-3 flex items-center gap-1 text-cream text-xs font-semibold bg-ink/30 backdrop-blur px-2 py-1 rounded-full">
          <Star size={11} className="fill-turmeric text-turmeric" /> {dish.rating}
        </span>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-semibold leading-tight">{dish.name}</h3>
          <span className="font-mono-price text-chili font-bold whitespace-nowrap">₹{dish.price}</span>
        </div>
        <p className="mt-2 text-xs text-ink/55 leading-relaxed line-clamp-2">{dish.description}</p>

        <div className="mt-3 flex items-center gap-3 text-[11px] text-ink/45">
          <span className="flex items-center gap-1"><Clock size={12} /> {dish.time}</span>
          <span className="flex items-center gap-1">
            {Array.from({ length: 3 }).map((_, i) => (
              <Flame key={i} size={12} className={i < dish.spice ? "fill-chili text-chili" : "text-ink/15"} />
            ))}
          </span>
          <span>{dish.calories} kcal</span>
        </div>

        <button className="mt-4 w-full py-2.5 rounded-xl bg-ink text-cream text-sm font-semibold hover:bg-chili transition-colors">
          Add to Order
        </button>
      </div>
    </motion.div>
  );
}
