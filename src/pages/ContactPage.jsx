import { MapPin, Phone, Clock, MessageCircle, Navigation } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import ReservationForm from "../components/ReservationForm";

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-canvas">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading eyebrow="Contact & Reservations" title="Come hungry. We'll handle the rest." align="left" />

        <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <div className="rounded-3xl overflow-hidden shadow-lg mb-6 h-72">
              <iframe
                title="Ruchi Restaurant location"
                className="w-full h-full border-0"
                loading="lazy"
                src="https://www.google.com/maps?q=Kozhikode+Mavoor+Areacode+Road,+Mavoor,+Kerala+673661&output=embed"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              <div className="bg-white rounded-2xl p-5 shadow-[0_4px_16px_rgba(0,0,0,0.04)]">
                <MapPin className="text-chili mb-2" size={20} />
                <p className="font-semibold text-sm mb-1">Address</p>
                <p className="text-xs text-ink/55 leading-relaxed">Kozhikode - Mavoor - Areacode Road, Mavoor, Kerala 673661</p>
              </div>
              <div className="bg-white rounded-2xl p-5 shadow-[0_4px_16px_rgba(0,0,0,0.04)]">
                <Clock className="text-curry mb-2" size={20} />
                <p className="font-semibold text-sm mb-1">Hours</p>
                <p className="text-xs text-ink/55">Everyday, 6:00 AM – 10:00 PM</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a href="tel:+919747266296" className="flex items-center gap-2 px-5 py-3 rounded-full bg-ink text-cream text-sm font-semibold hover:-translate-y-0.5 transition-transform">
                <Phone size={16} /> Call Us
              </a>
              <a href="https://wa.me/919747266296" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-3 rounded-full bg-curry text-white text-sm font-semibold hover:-translate-y-0.5 transition-transform">
                <MessageCircle size={16} /> WhatsApp
              </a>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Kozhikode+Mavoor+Areacode+Road,+Mavoor,+Kerala+673661"
                target="_blank" rel="noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-full border-2 border-ink/10 text-sm font-semibold hover:border-chili hover:text-chili transition-colors"
              >
                <Navigation size={16} /> Get Directions
              </a>
            </div>
          </div>

          <ReservationForm />
        </div>
      </div>
    </div>
  );
}
