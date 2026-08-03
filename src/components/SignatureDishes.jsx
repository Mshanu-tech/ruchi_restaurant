import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import DishCard from "./DishCard";
import { menuItems } from "../data/menuData";

const featured = menuItems.filter((d) =>
  ["beef-biriyani", "mandi", "chicken-pollichathu", "ghee-dosa"].includes(d.id)
);

export default function SignatureDishes() {
  return (
    <section className="py-24 md:py-32 bg-canvas">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading
          eyebrow="Signature Dishes"
          title="What families keep coming back for."
          subtitle="Four dishes that built our name — the rest of the menu earns its place next to them."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((dish, i) => (
            <DishCard dish={dish} key={dish.id} index={i} />
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-ink/10 font-semibold hover:border-chili hover:text-chili transition-colors"
          >
            Explore Full Menu <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
