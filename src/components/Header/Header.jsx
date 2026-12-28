import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navigation } from "../../data/portfolio";
import "./Header.css";

export default function Header({ onOpenResume }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#home" onClick={closeMenu}>
          KU<span>.</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a
            className="button button-primary header-resume"
            href="/resume/MyCV.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume
          </a>
          <button
            className="mobile-menu-button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      <div className={`mobile-nav ${menuOpen ? "mobile-nav-open" : ""}`}>
        {navigation.map((item) => (
          <a key={item.href} href={item.href} onClick={closeMenu}>
            {item.label}
          </a>
        ))}
        <button
          className="button button-primary"
          onClick={() => {
            closeMenu();
            onOpenResume();
          }}
        >
          View Resume
        </button>
      </div>
    </header>
  );
}
