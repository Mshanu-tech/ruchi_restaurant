import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

const LINKS = [
  { label: "Home", to: "/", section: null },
  { label: "About", to: "/", section: "about" },
  { label: "Menu", to: "/menu", section: null },
  { label: "Specials", to: "/", section: "offers" },
  { label: "Gallery", to: "/gallery", section: null },
  { label: "Testimonials", to: "/", section: "testimonials" },
  { label: "Catering", to: "/catering", section: null },
  { label: "Contact", to: "/contact", section: null },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location]);

  const goTo = (link) => {
    if (link.section) {
      if (location.pathname !== "/") {
        navigate("/");
        setTimeout(() => {
          document.getElementById(link.section)?.scrollIntoView({ behavior: "smooth" });
        }, 300);
      } else {
        document.getElementById(link.section)?.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate(link.to);
      window.scrollTo({ top: 0 });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "py-2 glass shadow-[0_4px_30px_rgba(0,0,0,0.06)]" : "py-4 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <img
              src="/logo.svg"
              alt="Saffron House logo"
              className="h-10 w-auto object-contain"
            />
            <span className="font-display text-xl font-semibold text-ink">Saffron House</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {LINKS.map((link) => (
              <button
                key={link.label}
                onClick={() => goTo(link)}
                className="px-4 py-2 text-sm font-medium text-ink/70 hover:text-chili rounded-full hover:bg-chili/5 transition-colors"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a href="tel:+919876543210" className="flex items-center gap-2 text-sm font-semibold text-ink/80 hover:text-chili transition-colors">
              <Phone size={16} /> +91 98765 43210
            </a>
            <button
              onClick={() => goTo({ to: "/contact" })}
              className="relative overflow-hidden px-5 py-2.5 rounded-full bg-chili text-cream text-sm font-semibold shadow-lg shadow-chili/25 hover:shadow-chili/40 hover:-translate-y-0.5 transition-all"
            >
              Reserve Table
            </button>
          </div>

          <button className="lg:hidden text-ink" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-ink/95 backdrop-blur-sm lg:hidden"
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="flex flex-col items-center justify-center h-full gap-2"
            >
              {LINKS.map((link, i) => (
                <motion.button
                  key={link.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                  onClick={() => goTo(link)}
                  className="text-cream font-display text-2xl py-3 hover:text-turmeric transition-colors"
                >
                  {link.label}
                </motion.button>
              ))}
              <a href="tel:+919876543210" className="mt-6 text-turmeric font-semibold flex items-center gap-2">
                <Phone size={16} /> +91 98765 43210
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
