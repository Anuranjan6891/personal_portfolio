import { useState } from "react";
import { Container, Row, Col, Tab, Nav, Modal } from "react-bootstrap";
import { BoxArrowUpRight, CheckCircle } from "react-bootstrap-icons";
import { ProjectCard } from "./ProjectCard";
import colorSharp2 from "../assets/img/color-sharp2.png";
import "animate.css";
import TrackVisibility from "react-on-screen";
import { projectsData } from "../data/resumeData";

export const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const renderProjects = (category) =>
    projectsData
      .filter(
        (project) => category === "all" || project.category === category
      )
      .map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          onSelect={setSelectedProject}
        />
      ));

  return (
    <section className="project" id="projects">
      <Container>
        <Row>
          <Col xs={12}>
            <TrackVisibility once>
              {({ isVisible }) => (
                <div
                  className={
                    isVisible ? "animate__animated animate__fadeIn" : ""
                  }
                >
                  <span className="section-eyebrow text-center d-block">
                    FEATURED WORK
                  </span>
                  <h2>Projects</h2>

                  <p className="project-intro">
                    Selected full-stack and frontend projects spanning AI-agent
                    security gateways, elderly-care service discovery, classroom
                    coordination platforms, and interactive web applications.
                  </p>

                  <Tab.Container id="projects-tabs" defaultActiveKey="all">
                    <Nav
                      variant="pills"
                      className="nav-pills mb-5 justify-content-center align-items-center"
                    >
                      <Nav.Item>
                        <Nav.Link eventKey="all">All Projects</Nav.Link>
                      </Nav.Item>

                      <Nav.Item>
                        <Nav.Link eventKey="fullstack">
                          Full-Stack &amp; Security
                        </Nav.Link>
                      </Nav.Item>

                      <Nav.Item>
                        <Nav.Link eventKey="web">Frontend &amp; Web</Nav.Link>
                      </Nav.Item>
                    </Nav>

                    <Tab.Content id="slideInUp">
                      <Tab.Pane eventKey="all">
                        <Row className="project-grid">
                          {renderProjects("all")}
                        </Row>
                      </Tab.Pane>

                      <Tab.Pane eventKey="fullstack">
                        <Row className="project-grid">
                          {renderProjects("fullstack")}
                        </Row>
                      </Tab.Pane>

                      <Tab.Pane eventKey="web">
                        <Row className="project-grid">
                          {renderProjects("web")}
                        </Row>
                      </Tab.Pane>
                    </Tab.Content>
                  </Tab.Container>
                </div>
              )}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>

      <Modal
        show={Boolean(selectedProject)}
        onHide={() => setSelectedProject(null)}
        centered
        size="lg"
        contentClassName="project-modal-content"
      >
        {selectedProject && (
          <>
            <Modal.Header closeButton closeVariant="white">
              <div>
                <span className="project-category-badge mb-2 d-inline-block">
                  {selectedProject.categoryLabel}
                </span>
                <Modal.Title>{selectedProject.title}</Modal.Title>
                <p className="project-modal-subtitle">
                  {selectedProject.subtitle}
                </p>
              </div>
            </Modal.Header>
            <Modal.Body>
              <div className="project-modal-image-wrap">
                <img
                  src={selectedProject.imgUrl}
                  alt={`${selectedProject.title} preview`}
                />
              </div>

              <h5 className="project-modal-heading">Key Contributions</h5>
              <ul className="project-modal-highlights">
                {selectedProject.highlights.map((item) => (
                  <li key={item}>
                    <CheckCircle size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h5 className="project-modal-heading">Technologies Used</h5>
              <div className="project-tech-list">
                {selectedProject.tech.map((item) => (
                  <span className="project-tech-pill" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </Modal.Body>
            <Modal.Footer>
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="project-live-link"
                >
                  <span>Visit Live Application</span>
                  <BoxArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                className="project-modal-close-btn"
                onClick={() => setSelectedProject(null)}
              >
                Close
              </button>
            </Modal.Footer>
          </>
        )}
      </Modal>

      <img
        className="background-image-right"
        src={colorSharp2}
        alt=""
        aria-hidden="true"
      />
    </section>
  );
};
