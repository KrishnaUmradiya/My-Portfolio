import { profile } from "../../data/portfolio";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="brand">KU<span>.</span></span>
          <span>© {new Date().getFullYear()} {profile.fullName}. Built with clean code.</span>
        </div>
        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          <a className="top-link" href="#home">Top ↑</a>
        </div>
      </div>
    </footer>
  );
}
