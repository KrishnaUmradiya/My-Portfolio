import { useState } from "react";
import { skills, skillFilters } from "../../data/portfolio";
import "./Skills.css";

export default function Skills() {
  const [filter, setFilter] = useState("all");
  const visibleSkills = filter === "all" ? skills : skills.filter((skill) => skill.category === filter);

  return (
    <section className="section container" id="skills">
      <div className="section-heading section-heading-row reveal">
        <div><span className="eyebrow">02 / Technical Arsenal</span><h2>Skills &amp; Technologies</h2></div>
        <div className="filter-tabs" role="group" aria-label="Filter skills">
          {skillFilters.map((item) => (
            <button key={item.value} className={filter === item.value ? "filter-tab active" : "filter-tab"} onClick={() => setFilter(item.value)}>{item.label}</button>
          ))}
        </div>
      </div>
      <div className="skills-grid">
        {visibleSkills.map((skill) => (
          <article className="spotlight-card skill-card" key={skill.name}>
            <div className="skill-card-top"><strong>{skill.name}</strong><span className={`skill-tag ${skill.accent}`}>{skill.tag}</span></div>
            <div className="skill-track"><span className={skill.accent} style={{ width: `${skill.level}%` }} /></div>
            <div className="skill-meta"><span>Proficiency</span><strong>{skill.level}%</strong></div>
          </article>
        ))}
      </div>
    </section>
  );
}
