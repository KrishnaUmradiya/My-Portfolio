import { profile } from "../../data/portfolio";
import "./About.css";

export default function About() {
  return (
    <section className="section container" id="about">
      <div className="section-heading reveal">
        <span className="eyebrow">01 / About Me</span>
        <h2>Building clean, user-first digital products</h2>
      </div>
      <div className="about-grid">
        <article className="spotlight-card about-bio reveal">
          <p>{profile.about}</p>
          <p>{profile.aboutExtra}</p>
          <div className="tag-list">{profile.focusTags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        </article>
        <div className="stats-grid">
          {profile.stats.map((stat) => (
            <article className="spotlight-card stat-card reveal" key={stat.label}>
              <span className={`stat-label ${stat.tone}`}>{stat.label}</span>
              <strong>{stat.value}</strong>
              <p>{stat.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
