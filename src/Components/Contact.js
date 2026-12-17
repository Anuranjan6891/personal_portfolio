import { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Envelope, Telephone, GeoAlt, Linkedin } from "react-bootstrap-icons";
import contactImg from "../assets/img/contact-img.svg";
import "animate.css";
import TrackVisibility from "react-on-screen";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import emailjs from "@emailjs/browser";
import { profileData } from "../data/resumeData";

const SERVICE_ID =
  process.env.REACT_APP_EMAILJS_SERVICE_ID || "service_atip45z";
const TEMPLATE_ID =
  process.env.REACT_APP_EMAILJS_TEMPLATE_ID || "template_t2i650b";
const PUBLIC_KEY =
  process.env.REACT_APP_EMAILJS_PUBLIC_KEY || "ODyIW7fTIQU27wrgC";

export const Contact = () => {
  const formInitialDetails = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  };
  const [formDetails, setFormDetails] = useState(formInitialDetails);
  const [buttonText, setButtonText] = useState("Send Message");
  const [status, setStatus] = useState({});
  const [fallbackMailto, setFallbackMailto] = useState("");

  const onFormUpdate = (category, value) => {
    setFormDetails((prev) => ({
      ...prev,
      [category]: value,
    }));
  };

  const buildMailtoLink = (details) => {
    const fullName = `${details.firstName} ${details.lastName}`.trim();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${fullName || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${fullName}\nEmail: ${details.email}\nPhone: ${
        details.phone || "N/A"
      }\n\nMessage:\n${details.message}`
    );
    return `mailto:${profileData.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setButtonText("Sending...");
    setStatus({});
    setFallbackMailto("");

    try {
      await addDoc(collection(db, "contacts"), {
        firstName: formDetails.firstName,
        lastName: formDetails.lastName,
        email: formDetails.email,
        phone: formDetails.phone,
        message: formDetails.message,
        createdAt: serverTimestamp(),
      });

      try {
        await emailjs.send(
          SERVICE_ID,
          TEMPLATE_ID,
          {
            first_name: formDetails.firstName,
            last_name: formDetails.lastName,
            email: formDetails.email,
            phone: formDetails.phone,
            message: formDetails.message,
          },
          { publicKey: PUBLIC_KEY }
        );
      } catch (emailError) {
        console.error("EmailJS error: ", emailError);
      }

      setButtonText("Send Message");
      setFormDetails(formInitialDetails);
      setStatus({
        success: true,
        message: "Message sent successfully! I will get back to you soon.",
      });
    } catch (error) {
      console.error("Firestore error: ", error);
      setButtonText("Send Message");
      setFallbackMailto(buildMailtoLink(formDetails));
      const message =
        error?.code === "permission-denied"
          ? "Contact form storage is currently restricted by database permissions. You can send your message directly via your email app below."
          : "Something went wrong saving your message. You can send it directly via your email app below.";
      setStatus({
        success: false,
        message,
      });
    }
  };

  return (
    <section className="contact" id="connect">
      <Container>
        <Row className="align-items-center g-5">
          <Col xs={12} md={6}>
            <TrackVisibility once>
              {({ isVisible }) => (
                <div
                  className={
                    isVisible ? "animate__animated animate__fadeIn" : ""
                  }
                >
                  <img
                    src={contactImg}
                    alt="Contact illustration"
                    className="contact-illustration"
                  />

                  <div className="contact-direct-card">
                    <h3>Direct Contact</h3>
                    <p>
                      Open to software engineering internships, frontend roles,
                      and collaborative opportunities.
                    </p>

                    <div className="contact-direct-list">
                      <a
                        href={`mailto:${profileData.email}`}
                        className="contact-direct-item"
                      >
                        <Envelope size={16} aria-hidden="true" />
                        <span>{profileData.email}</span>
                      </a>

                      <a
                        href={profileData.phoneHref}
                        className="contact-direct-item"
                      >
                        <Telephone size={16} aria-hidden="true" />
                        <span>{profileData.phone}</span>
                      </a>

                      <div className="contact-direct-item">
                        <GeoAlt size={16} aria-hidden="true" />
                        <span>{profileData.location}</span>
                      </div>

                      <a
                        href={profileData.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="contact-direct-item"
                      >
                        <Linkedin size={16} aria-hidden="true" />
                        <span>linkedin.com/in/anuranjan-mk-640a64395</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </TrackVisibility>
          </Col>

          <Col xs={12} md={6}>
            <TrackVisibility once>
              {({ isVisible }) => (
                <div
                  className={
                    isVisible ? "animate__animated animate__fadeIn" : ""
                  }
                >
                  <span className="contact-eyebrow">CONNECT WITH ME</span>
                  <h2>Get In Touch</h2>
                  <form onSubmit={handleSubmit}>
                    <Row>
                      <Col xs={12} sm={6} className="px-1">
                        <input
                          type="text"
                          value={formDetails.firstName}
                          placeholder="First Name"
                          required
                          onChange={(e) =>
                            onFormUpdate("firstName", e.target.value)
                          }
                        />
                      </Col>
                      <Col xs={12} sm={6} className="px-1">
                        <input
                          type="text"
                          value={formDetails.lastName}
                          placeholder="Last Name"
                          onChange={(e) =>
                            onFormUpdate("lastName", e.target.value)
                          }
                        />
                      </Col>
                      <Col xs={12} sm={6} className="px-1">
                        <input
                          type="email"
                          value={formDetails.email}
                          placeholder="Email Address"
                          required
                          onChange={(e) =>
                            onFormUpdate("email", e.target.value)
                          }
                        />
                      </Col>
                      <Col xs={12} sm={6} className="px-1">
                        <input
                          type="tel"
                          value={formDetails.phone}
                          placeholder="Phone No."
                          onChange={(e) =>
                            onFormUpdate("phone", e.target.value)
                          }
                        />
                      </Col>
                      <Col xs={12} className="px-1">
                        <textarea
                          rows="6"
                          value={formDetails.message}
                          placeholder="Message"
                          required
                          onChange={(e) =>
                            onFormUpdate("message", e.target.value)
                          }
                        ></textarea>
                        <button type="submit">
                          <span>{buttonText}</span>
                        </button>
                      </Col>
                      {status.message && (
                        <Col xs={12} className="px-1 mt-3">
                          <div
                            className={`contact-status ${
                              status.success === false ? "danger" : "success"
                            }`}
                          >
                            <p>{status.message}</p>
                            {status.success === false && fallbackMailto && (
                              <a
                                href={fallbackMailto}
                                className="contact-fallback-link"
                              >
                                Send via Email App
                              </a>
                            )}
                          </div>
                        </Col>
                      )}
                    </Row>
                  </form>
                </div>
              )}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
    </section>
  );
};
