import colorSharp from "../assets/img/color-sharp.png";
import { skillGroups } from "../data/resumeData";

export const Skills = () => {
  return (
    <section className="skill" id="skills">
      <div className="container">
        <div className="skill-bx">
          <span className="skill-eyebrow">TECHNICAL EXPERTISE</span>

          <h2>Skills &amp; Technologies</h2>

          <p className="skill-intro">
            Full-stack technologies, backend services, and UI/UX workflows I use
            to build scalable web applications, design intuitive interfaces, and
            collaborate across engineering teams.
          </p>

          <div className="skill-grid">
            {skillGroups.map((group) => (
              <div className="skill-card" key={group.title}>
                <div className="skill-card-heading">
                  <span className="skill-card-line"></span>
                  <h3>{group.title}</h3>
                </div>

                <p className="skill-card-subtitle">{group.subtitle}</p>

                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span className="skill-tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <img
        className="background-image-left"
        src={colorSharp}
        alt=""
        aria-hidden="true"
      />
    </section>
  );
};
