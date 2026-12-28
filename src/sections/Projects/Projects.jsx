
import { useMemo, useState } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { projects, projectFilters } from "../../data/portfolio";
import Modal from "../../components/Modal/Modal";
import "./Projects.css";

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter]
  );

  return (
    <section className="section container" id="projects">
      <div className="section-heading section-heading-row reveal">
        <div>
          <span className="eyebrow">03 / Selected Work</span>
          <h2>Featured Projects</h2>
        </div>

        <div className="filter-tabs" role="group" aria-label="Filter projects">
          {projectFilters.map((item) => (
            <button
              key={item.value}
              className={
                filter === item.value
                  ? "filter-tab active"
                  : "filter-tab"
              }
              onClick={() => setFilter(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-grid">
        {visibleProjects.map((project) => (
          <article
            className="spotlight-card project-card"
            key={project.id}
          >
            {/* Project Screenshot */}
            <div className={`project-preview ${project.gradient}`}>
              {project.image ? (
                <img
                  className="project-screenshot"
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  loading="lazy"
                />
              ) : (
                <>
                  <div className="preview-grid" />
                  <div className="preview-content">
                    <span>{project.badge}</span>
                    <strong>
                      {project.title.split("—")[0].trim()}
                    </strong>
                  </div>
                </>
              )}
            </div>

            <div className="project-body">
              <span className="project-category">
                {project.categoryLabel}
              </span>

              <h3>{project.title}</h3>

              <p className="project-summary">
                {project.summary}
              </p>

              <div className="project-tech">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-actions">
                <button
                  className="case-study-button"
                  onClick={() => setSelectedProject(project)}
                >
                  Case Study / Preview
                  <ArrowUpRight size={15} />
                </button>

                <a href="#contact" className="inquire-link">
                  Inquire
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <Modal
        open={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        className="project-modal"
      >
        {selectedProject && (
          <div className="project-detail">
            <span className="eyebrow">
              {selectedProject.categoryLabel}
            </span>

            <h2>{selectedProject.title}</h2>

            {/* Project Screenshot in Modal */}
            {selectedProject.image && (
              <div className="detail-image">
                <img
                  src={selectedProject.image}
                  alt={`${selectedProject.title} full preview`}
                />
              </div>
            )}

            <p className="detail-summary">
              {selectedProject.summary}
            </p>

            <div className="project-tech detail-tech">
              {selectedProject.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <div className="detail-panel">
              <h3>Key Features</h3>
              <ul>
                {selectedProject.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>

            <div className="detail-panel">
              <h3>Architecture &amp; Outcome</h3>
              <p>
                <strong>Architecture:</strong>{" "}
                {selectedProject.architecture}
              </p>
              <p>
                <strong>Outcome:</strong>{" "}
                {selectedProject.outcome}
              </p>
            </div>

            <div className="detail-actions">
              {selectedProject.demo && (
                <a
                  className="button button-primary"
                  href={selectedProject.demo}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo <ExternalLink size={15} />
                </a>
              )}

              {selectedProject.source && (
                <a
                  className="button button-outline"
                  href={selectedProject.source}
                  target="_blank"
                  rel="noreferrer"
                >
                  View Source Code <GithubIcon />
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}

function GithubIcon() {
  return <ArrowUpRight size={15} />;
}
