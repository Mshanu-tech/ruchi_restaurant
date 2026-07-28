import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { Star, Quote } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { testimonials } from "../data/siteData";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-canvas overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading eyebrow="Testimonials" title="What our regulars say." />
      </div>
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        loop
        slidesPerView={1.15}
        spaceBetween={20}
        breakpoints={{
          640: { slidesPerView: 2.2 },
          1024: { slidesPerView: 3.2 },
        }}
        className="!px-5 md:!px-8 !pb-4"
      >
        {testimonials.map((t) => (
          <SwiperSlide key={t.name}>
            <div className="bg-white rounded-3xl p-7 h-full shadow-[0_8px_24px_rgba(0,0,0,0.05)] flex flex-col">
              <Quote className="text-chili/20 mb-3" size={32} />
              <p className="text-ink/70 text-sm leading-relaxed flex-1">{t.text}</p>
              <div className="mt-5 flex items-center gap-3">
                <img src={t.photo} alt={t.name} className="w-11 h-11 rounded-full object-cover" loading="lazy" />
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-ink/40">{t.location}</p>
                </div>
                <div className="ml-auto flex">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={12} className="fill-turmeric text-turmeric" />
                  ))}
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
