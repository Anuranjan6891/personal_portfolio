import { Col } from "react-bootstrap";
import { BoxArrowUpRight, InfoCircle } from "react-bootstrap-icons";

export const ProjectCard = ({ project, onSelect }) => {
  const { title, subtitle, categoryLabel, summary, imgUrl, tech, liveUrl } =
    project;

  return (
    <Col xs={12} md={6} className="project-column">
      <article className="project-card">
        <div
          className="proj-imgbx"
          onClick={() => onSelect(project)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelect(project);
            }
          }}
          aria-label={`View details for ${title}`}
        >
          <img
            src={imgUrl}
            alt={`${title} preview`}
            className="project-image"
          />
          <div className="proj-hover-cue">
            <span>View Project Highlights</span>
          </div>
        </div>

        <div className="project-card-body">
          <div className="project-card-meta">
            <span className="project-category-badge">{categoryLabel}</span>
            {liveUrl && (
              <span className="project-live-badge">Live Deployment</span>
            )}
          </div>

          <h4>{title}</h4>
          <p className="project-subtitle">{subtitle}</p>
          <p className="project-summary">{summary}</p>

          <div className="project-tech-list">
            {tech.map((item) => (
              <span className="project-tech-pill" key={item}>
                {item}
              </span>
            ))}
          </div>

          <div className="project-card-actions">
            <button
              type="button"
              className="project-detail-btn"
              onClick={() => onSelect(project)}
            >
              <InfoCircle size={15} aria-hidden="true" />
              <span>View Details</span>
            </button>

            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noreferrer"
                className="project-live-link"
              >
                <span>Live Site</span>
                <BoxArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </article>
    </Col>
  );
};
