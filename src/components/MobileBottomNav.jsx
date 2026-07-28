import { NavLink } from "react-router-dom";
import { Home, UtensilsCrossed, Image, PhoneCall } from "lucide-react";

const items = [
  { to: "/", icon: Home, label: "Home" },
  { to: "/menu", icon: UtensilsCrossed, label: "Menu" },
  { to: "/gallery", icon: Image, label: "Gallery" },
  { to: "/contact", icon: PhoneCall, label: "Contact" },
];

export default function MobileBottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden glass border-t border-ink/5 pb-[env(safe-area-inset-bottom)]">
      <div className="flex justify-around items-center py-2">
        {items.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 px-4 py-1.5 rounded-2xl transition-colors ${
                isActive ? "text-chili" : "text-ink/50"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                <span className="text-[10px] font-medium">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
