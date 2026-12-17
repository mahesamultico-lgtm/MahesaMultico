import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navigation = [
  { name: "Home", id: "home" },
  { name: "About Us", id: "about" },
  { name: "Services", id: "services" },
  { name: "Portfolio", id: "portfolio" },
  { name: "Contact Us", id: "contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { hash } = useLocation();
  const activeId = hash.replace("#", "") || "home";

  const linkClass = (id) =>
    `block text-sm font-semibold transition-colors duration-200 ${
      activeId === id ? "text-amber-600" : "text-slate-700 hover:text-amber-600"
    }`;

  const navItems = (mobile = false) => navigation.map((item) => (
    <Link
      key={item.id}
      to={`/#${item.id}`}
      onClick={() => mobile && setIsOpen(false)}
      className={linkClass(item.id)}
    >
      {item.name}
    </Link>
  ));

  return (
    <header className="sticky top-0 z-[100] border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md">
      <nav className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between px-5 py-4 md:px-6">
        <Link to="/#home" onClick={() => setIsOpen(false)} className="text-xl font-extrabold tracking-tight text-slate-900 md:text-2xl">
          MAHESA<span className="text-amber-600"> MULTICO</span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">{navItems()}</div>

        <button
          type="button"
          className="rounded-lg p-2 text-slate-800 transition hover:bg-slate-100 md:hidden"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-slate-200 bg-white px-6 py-5 shadow-lg md:hidden">
          <div className="flex flex-col gap-5">{navItems(true)}</div>
        </div>
      )}
    </header>
  );
}
