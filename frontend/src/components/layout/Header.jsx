import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navItems = [["Home","home"],["About","about"],["Products","products"],["Services","services"],["Process","process"],["Partnership","partnership"],["Contact","contact"]];

export default function Header({ active }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">M</span>
          <span className="brand-name">MAHESA <b>MULTICO</b><small>INDONESIAN SOURCING & TRADE</small></span>
        </a>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navItems.map(([label,id]) => <a key={id} className={active === id ? "active" : ""} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Let's Talk <ArrowUpRight size={15} /></a>
        </div>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" type="button">{menuOpen ? <X /> : <Menu />}</button>
      </nav>
    </header>
  );
}
