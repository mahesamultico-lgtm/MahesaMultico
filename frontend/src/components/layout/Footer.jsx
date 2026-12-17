import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-top">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">M</span>
          <span className="brand-name">MAHESA <b>MULTICO</b><small>INDONESIAN SOURCING & TRADE</small></span>
        </a>
        <p>Connecting Indonesian craftsmanship<br />to global markets.</p>
        <a className="footer-top-link" href="#home">BACK TO TOP <ArrowUpRight size={16} /></a>
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} MAHESA MULTICO. ALL RIGHTS RESERVED.</span>
        <span>INDONESIAN ORIGIN · GLOBAL OPPORTUNITIES</span>
      </div>
    </footer>
  );
}
