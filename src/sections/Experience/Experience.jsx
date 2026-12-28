import { profile } from "../../data/portfolio";
import "./Experience.css";

export default function Experience() {
  return (
    <section className="section container" id="experience">
      <div className="section-heading reveal"><span className="eyebrow">04 / Journey</span><h2>Experience &amp; Education</h2></div>
      <div className="timeline">
        {profile.experience.map((item) => (
          <article className="timeline-item reveal" key={`${item.role}-${item.company}`}>
            <span className="timeline-dot teal-dot" />
            <div className="spotlight-card timeline-card">
              <div className="timeline-meta"><span className="status-pill teal-pill">{item.status}</span><span>{item.meta}</span></div>
              <h3>{item.role}</h3><strong className="timeline-company">{item.company}</strong>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
        {profile.education.slice().reverse().map((item, index) => (
          <article className="timeline-item reveal" key={item.label}>
            <span className={`timeline-dot ${index === 0 ? "amber-dot" : "gray-dot"}`} />
            <div className="spotlight-card timeline-card">
              <div className="timeline-meta">
                <span className={`status-pill ${item.status === "Pursuing" ? "amber-pill" : "gray-pill"}`}>{item.status}{item.status === "Pursuing" ? " · External Mode" : ""}</span>
                <span>{item.type}</span>
              </div>
              <h3>{item.label === "MCA" ? "Master of Computer Applications (MCA)" : "Bachelor of Computer Applications (BCA)"}</h3>
              <strong className="timeline-company">{item.institution}</strong>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
