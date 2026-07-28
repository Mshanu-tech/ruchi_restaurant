import { Link } from "react-router-dom";
import { useState } from "react";
import { AtSign, Globe2, MapPin, Phone, Clock, Send } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <footer className="bg-ink text-cream pt-20 pb-28 lg:pb-10">
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid md:grid-cols-4 gap-10 mb-14">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-4">
            <img
              src="/Logo.png"
              alt="Ruchi Restaurant logo"
              className="h-10 w-auto object-contain rounded-full"
            />
            <span className="font-display text-xl font-semibold">Ruchi</span>
          </Link>
          <p className="text-cream/50 text-sm leading-relaxed">
            Authentic Kerala cuisine on the Mavoor–Areacode Road. Dine in, takeaway, drive-through, delivery & catering.
          </p>
          <div className="flex gap-3 mt-5">
            <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full bg-white/5 hover:bg-chili flex items-center justify-center transition-colors"><AtSign size={16} /></a>
            <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full bg-white/5 hover:bg-chili flex items-center justify-center transition-colors"><Globe2 size={16} /></a>
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-cream/70">Quick Links</h4>
          <ul className="space-y-2.5 text-sm text-cream/50">
            {[["Home","/"],["Menu","/menu"],["Gallery","/gallery"],["Catering","/catering"],["Contact","/contact"]].map(([l,to]) => (
              <li key={l}><Link to={to} className="hover:text-turmeric transition-colors">{l}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-cream/70">Opening Hours</h4>
          <p className="flex items-center gap-2 text-sm text-cream/50 mb-2"><Clock size={14} className="text-turmeric" /> Everyday</p>
          <p className="text-2xl font-display">6:00 AM – 10:00 PM</p>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-cream/70">Contact</h4>
          <p className="flex items-start gap-2 text-sm text-cream/50 mb-3">
            <MapPin size={14} className="text-turmeric mt-0.5 shrink-0" />
            Kozhikode - Mavoor - Areacode Road, Mavoor, Kerala 673661
          </p>
          <a href="tel:+919747266296" className="flex items-center gap-2 text-sm text-cream/70 hover:text-turmeric transition-colors mb-5">
            <Phone size={14} /> 097472 66296
          </a>

          <h4 className="font-semibold mb-2 text-sm uppercase tracking-wider text-cream/70">Newsletter</h4>
          {sent ? (
            <p className="text-curry text-sm">Subscribed — thanks!</p>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); if (email) setSent(true); }}
              className="flex gap-2"
            >
              <input
                type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-turmeric"
              />
              <button className="px-3 py-2 rounded-lg bg-chili hover:bg-chili-dark transition-colors" aria-label="Subscribe">
                <Send size={15} />
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-cream/40">
        <p>© {new Date().getFullYear()} Ruchi Restaurant, Mavoor. All rights reserved.</p>
        <div className="flex gap-5">
          <a href="#" className="hover:text-turmeric transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-turmeric transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
}
