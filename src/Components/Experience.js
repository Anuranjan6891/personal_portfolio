import { Container, Row, Col } from "react-bootstrap";
import { Briefcase, Mortarboard, Award } from "react-bootstrap-icons";
import {
  experienceData,
  educationData,
  workshopsData,
} from "../data/resumeData";

export const Experience = () => {
  return (
    <section className="resume-section" id="experience">
      <Container>
        <div className="section-header">
          <span className="section-eyebrow">BACKGROUND &amp; CREDENTIALS</span>
          <h2>Experience &amp; Education</h2>
          <p className="section-intro">
            Practical internship experience in frontend and application planning,
            backed by an Information Technology degree and hands-on technical
            workshops.
          </p>
        </div>

        <Row className="g-4 align-items-stretch">
          <Col xs={12} lg={7}>
            <div className="resume-panel h-100">
              <div className="resume-panel-header">
                <span className="resume-icon-badge" aria-hidden="true">
                  <Briefcase size={20} />
                </span>
                <div>
                  <h3>Work Experience</h3>
                  <p>Industry internship &amp; hands-on engineering</p>
                </div>
              </div>

              {experienceData.map((exp) => (
                <article
                  className="timeline-card"
                  key={`${exp.company}-${exp.role}`}
                >
                  <div className="timeline-card-top">
                    <div>
                      <span className="timeline-badge">{exp.type}</span>
                      <h4>{exp.role}</h4>
                      <p className="timeline-org">{exp.company}</p>
                    </div>
                    <span className="timeline-date" title={exp.exactDates}>
                      {exp.period}
                    </span>
                  </div>

                  <ul className="timeline-bullets">
                    {exp.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="resume-tech-tags">
                    {exp.tech.map((tag) => (
                      <span className="resume-tech-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}

              <div className="workshops-block">
                <div className="resume-panel-subhead">
                  <Award size={18} aria-hidden="true" />
                  <h4>Certifications &amp; Workshops</h4>
                </div>

                <div className="workshops-grid">
                  {workshopsData.map((workshop) => (
                    <div className="workshop-card" key={workshop.title}>
                      <h5>{workshop.title}</h5>
                      <span className="workshop-org">{workshop.organizer}</span>
                      <p>{workshop.focus}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Col>

          <Col xs={12} lg={5}>
            <div className="resume-panel h-100">
              <div className="resume-panel-header">
                <span className="resume-icon-badge" aria-hidden="true">
                  <Mortarboard size={20} />
                </span>
                <div>
                  <h3>Education</h3>
                  <p>Academic foundation in Information Technology</p>
                </div>
              </div>

              <div className="education-list">
                {educationData.map((edu) => (
                  <article
                    className="education-item"
                    key={`${edu.institution}-${edu.degree}`}
                  >
                    <div className="education-top">
                      <span className="timeline-date">{edu.period}</span>
                      <span className="education-score">{edu.score}</span>
                    </div>
                    <h4>{edu.degree}</h4>
                    <p className="timeline-org">{edu.institution}</p>
                    <span className="education-location">{edu.location}</span>
                  </article>
                ))}
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};
