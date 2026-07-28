import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, LayoutGrid, List, Download } from "lucide-react";
import DishCard from "../components/DishCard";
import SectionHeading from "../components/SectionHeading";
import { categories, menuItems } from "../data/menuData";

export default function MenuPage() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("popular");
  const [view, setView] = useState("grid");

  const items = useMemo(() => {
    let list = menuItems.filter((d) => category === "All" || d.category === category);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((d) => d.name.toLowerCase().includes(q) || d.description.toLowerCase().includes(q));
    }
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "popular") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [category, query, sort]);

  return (
    <div className="pt-28 sm:pt-32 pb-16 sm:pb-24 min-h-screen bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-8">
        <SectionHeading eyebrow="Full Menu" title="Everything we cook, all in one place." align="left" />

        <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between mb-6 sm:mb-8">
          <div className="flex gap-2 overflow-x-auto pb-2 -mb-2 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                  category === cat
                    ? "bg-chili text-cream border-chili"
                    : "border-ink/10 text-ink/60 hover:border-chili hover:text-chili"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
            <div className="relative w-full sm:w-auto">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/30" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dishes..."
                className="pl-9 pr-4 py-2.5 rounded-full border border-ink/10 text-sm w-full sm:w-48 focus:outline-none focus:border-chili"
              />
            </div>
            <div className="flex gap-3 items-center">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="flex-1 sm:flex-none px-3 py-2.5 rounded-full border border-ink/10 text-xs sm:text-sm focus:outline-none focus:border-chili"
              >
                <option value="popular">Most Popular</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
              <div className="flex border border-ink/10 rounded-full p-1 shrink-0">
                <button onClick={() => setView("grid")} className={`p-1.5 rounded-full ${view === "grid" ? "bg-chili text-cream" : "text-ink/50"}`} aria-label="Grid view">
                  <LayoutGrid size={15} />
                </button>
                <button onClick={() => setView("list")} className={`p-1.5 rounded-full ${view === "list" ? "bg-chili text-cream" : "text-ink/50"}`} aria-label="List view">
                  <List size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col xs:flex-row items-start xs:items-center justify-between gap-2 mb-5 sm:mb-6">
          <p className="text-sm text-ink/50">{items.length} dishes found</p>
          <a href="/menu-ruchi-restaurant.pdf" download className="flex items-center gap-1.5 text-sm font-semibold text-chili hover:underline">
            <Download size={14} /> Download Menu PDF
          </a>
        </div>

        {items.length === 0 ? (
          <p className="text-center py-20 text-ink/40">No dishes match your search — try another keyword.</p>
        ) : view === "grid" ? (
          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {items.map((dish, i) => <DishCard dish={dish} key={dish.id} index={i} />)}
          </div>
        ) : (
          <div className="space-y-3 sm:space-y-4">
            {items.map((dish, i) => (
              <motion.div
                key={dish.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: (i % 6) * 0.05 }}
                className="flex gap-3 sm:gap-4 bg-white rounded-2xl p-3 sm:p-4 shadow-[0_4px_16px_rgba(0,0,0,0.04)]"
              >
                <img src={dish.image} alt={dish.name} className="w-16 h-16 sm:w-24 sm:h-24 rounded-xl object-cover shrink-0" loading="lazy" />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-display font-semibold text-sm sm:text-base leading-tight">{dish.name}</h3>
                    <span className="font-mono-price text-chili font-bold whitespace-nowrap text-sm sm:text-base">₹{dish.price}</span>
                  </div>
                  <p className="text-xs text-ink/50 mt-1 line-clamp-2">{dish.description}</p>
                  <p className="text-[11px] text-ink/40 mt-1">{dish.category} · {dish.time} · {dish.calories} kcal</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}