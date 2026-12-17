import { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import headerImg from "../assets/img/header-img.svg";
import { ArrowRightCircle, GeoAlt, Envelope } from "react-bootstrap-icons";
import "animate.css";
import TrackVisibility from "react-on-screen";
import { profileData } from "../data/resumeData";

export const Banner = () => {
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState("");
  const [delta, setDelta] = useState(140);
  const period = 1800;

  useEffect(() => {
    const ticker = setTimeout(() => {
      const i = loopNum % profileData.roles.length;
      const fullText = profileData.roles[i];
      const updatedText = isDeleting
        ? fullText.substring(0, text.length - 1)
        : fullText.substring(0, text.length + 1);

      setText(updatedText);

      if (!isDeleting && updatedText === fullText) {
        setIsDeleting(true);
        setDelta(period);
      } else if (isDeleting && updatedText === "") {
        setIsDeleting(false);
        setLoopNum((prev) => prev + 1);
        setDelta(140);
      } else {
        setDelta(isDeleting ? 65 : 110);
      }
    }, delta);

    return () => clearTimeout(ticker);
  }, [text, delta, isDeleting, loopNum]);

  return (
    <section className="banner" id="home">
      <Container>
        <Row className="align-items-center">
          <Col xs={12} md={7} xl={7}>
            <TrackVisibility once>
              {({ isVisible }) => (
                <div
                  className={
                    isVisible ? "animate__animated animate__fadeIn" : ""
                  }
                >
                  <span className="tagline">{profileData.tagline}</span>
                  <h1>
                    Hi, I&apos;m {profileData.name}{" "}
                    <span className="txt-rotate">
                      <span className="wrap">{text || "\u00A0"}</span>
                    </span>
                  </h1>
                  <p>{profileData.summary}</p>

                  <div className="hero-meta-strip">
                    <span className="hero-meta-pill">
                      <GeoAlt size={14} aria-hidden="true" />
                      {profileData.location}
                    </span>
                    <a
                      className="hero-meta-pill"
                      href={`mailto:${profileData.email}`}
                    >
                      <Envelope size={14} aria-hidden="true" />
                      {profileData.email}
                    </a>
                  </div>

                  <div className="hero-actions">
                    <a href="#connect" className="hero-primary-btn">
                      Let&apos;s Connect <ArrowRightCircle size={22} />
                    </a>
                    <a href="#projects" className="hero-secondary-btn">
                      View Projects
                    </a>
                  </div>
                </div>
              )}
            </TrackVisibility>
          </Col>

          <Col xs={12} md={5} xl={5}>
            <TrackVisibility once>
              {({ isVisible }) => (
                <div
                  className={
                    isVisible ? "animate__animated animate__zoomIn" : ""
                  }
                >
                  <img
                    src={headerImg}
                    alt="Developer workspace illustration"
                  />
                </div>
              )}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
    </section>
  );
};
