import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { profile, roles } from "../../data/portfolio";
import "./Hero.css";

export default function Hero({ onOpenResume, onToast }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let delay = deleting ? 45 : 85;
    let nextText = typedText;

    if (!deleting && typedText.length < current.length) {
      nextText = current.slice(0, typedText.length + 1);
    } else if (!deleting && typedText.length === current.length) {
      delay = 1800;
      const timer = window.setTimeout(() => setDeleting(true), delay);
      return () => window.clearTimeout(timer);
    } else if (deleting && typedText.length > 0) {
      nextText = current.slice(0, typedText.length - 1);
    } else if (deleting && typedText.length === 0) {
      setDeleting(false);
      setRoleIndex((index) => (index + 1) % roles.length);
      return undefined;
    }

    const timer = window.setTimeout(() => setTypedText(nextText), delay);
    return () => window.clearTimeout(timer);
  }, [typedText, deleting, roleIndex]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      onToast(`Copied: ${profile.email}`);
    } catch {
      window.location.href = `mailto:${profile.email}`;
      onToast("Opening your email application.");
    }
  };

  return (
    <section className="hero-section" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="availability-pill">
            <span className="availability-dot">              
            </span>
            {profile.availability}
          </div>
          <h1 className="hero-title">
            {profile.firstName}
            <br className="desktop-break" />
            <span>{profile.lastName}</span>
          </h1>
          <div className="typing-line">
            <span className="typing-prefix">&gt;</span>
            <span>{typedText}</span>
            <i className="typing-cursor" />
          </div>
          <p className="hero-description">
            {profile.summary} Currently pursuing <strong>MCA</strong>, with a{" "}
            <strong>BCA</strong> background and a strong interest in building
            modern web applications.
          </p>
          <div className="hero-buttons">
            <a className="button button-primary button-large" href="#projects">
              Explore My Work <ArrowUpRight size={17} />
            </a>
            <a
              className="button button-outline button-large"
              href="/resume/MyCV.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ArrowDown size={17} /> View Resume
            </a>
          </div>
          <div className="social-row">
            <a
              className="social-link"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={16} /> GitHub
            </a>
            <a
              className="social-link"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
            <button className="social-link" onClick={copyEmail}>
              <Mail size={16} /> Copy Email
            </button>
          </div>
        </div>

        <div className="hero-art">
          <div className="orbital-wrap">
            <div className="orbital-glow" />
            <div className="orbit-ring orbit-ring-one">
              <span />
            </div>
            <div className="orbit-ring orbit-ring-two">
              <span />
            </div>
            <div className="monogram-card">
              <strong>
                KU<span>.</span>
              </strong>
              <small>MERN · UI/UX</small>
            </div>
            <div className="tech-chip chip-react">⚛️ React.js</div>
            <div className="tech-chip chip-node">🟢 Node.js</div>
            <div className="tech-chip chip-mongo">🍃 MongoDB</div>
            <div className="tech-chip chip-js">JS · ES6+</div>
          </div>
        </div>
      </div>
    </section>
  );
}
