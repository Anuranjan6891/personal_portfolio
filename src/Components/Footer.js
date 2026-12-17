import { Container, Row, Col } from "react-bootstrap";
import navIcon1 from "../assets/img/nav-icon1.svg";
import navIcon2 from "../assets/img/nav-icon2.svg";
import navIcon3 from "../assets/img/nav-icon3.svg";
import { profileData } from "../data/resumeData";

export const Footer = () => {
  return (
    <footer className="footer" id="footer">
      <Container>
        <Row className="footer-main align-items-start">
          <Col xs={12} md={5} className="footer-brand">
            <a
              href="#home"
              className="brand-wordmark footer-wordmark"
              aria-label="Back to Home"
            >
              {/* <span className="brand-monogram">MK</span> */}
              <span className="brand-name">{profileData.name}</span>
            </a>
            <p className="footer-description">
              B.Tech IT student building responsive frontend interfaces,
              full-stack applications, and reliable user experiences with
              React.js, Node.js, Spring Boot, and Firebase.
            </p>
          </Col>

          <Col xs={12} sm={6} md={3} className="footer-links">
            <h5>Explore</h5>
            <a href="#home">Home</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience &amp; Education</a>
            <a href="#projects">Projects</a>
            <a href="#connect">Contact</a>
          </Col>

          <Col xs={12} sm={6} md={4} className="footer-connect">
            <h5>Let&apos;s Connect</h5>
            <p>
              {profileData.location} ·{" "}
              <a
                href={`mailto:${profileData.email}`}
                className="footer-email-link"
              >
                {profileData.email}
              </a>
            </p>

            <div className="social-icon">
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <img src={navIcon1} alt="" />
              </a>

              <a
                href={profileData.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <img src={navIcon2} alt="" />
              </a>

              <a
                href={profileData.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <img src={navIcon3} alt="" />
              </a>
            </div>
          </Col>
        </Row>

        <Row className="footer-bottom align-items-center">
          <Col xs={12} sm={8}>
            <p>
              © {new Date().getFullYear()} {profileData.name}. All Rights
              Reserved.
            </p>
          </Col>
          <Col xs={12} sm={4} className="footer-back-top">
            <a href="#home">Back to top ↑</a>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};
