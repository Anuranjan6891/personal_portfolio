import projImg1 from "../assets/img/project img1.png";
import projImg2 from "../assets/img/project img2.png";
import projImg3 from "../assets/img/project img3.png";
import projImg4 from "../assets/img/project img4.png";

export const profileData = {
  name: "M.K. Anuranjan",
  shortName: "Anuranjan",
  tagline: "B.Tech IT '27 · Frontend & Full-Stack Developer",
  roles: [
    "Full-Stack Developer",
    "Software-Engineer",
    // "UI/UX Designer",
  ],
  summary:
    "B.Tech Information Technology student graduating in 2027 with hands-on internship and full-stack project experience in React.js, Node.js, Spring Boot, and Firebase. Strong interpersonal, coordination, and problem-solving skills with a focus on building intuitive, reliable web applications and collaborating effectively across teams.",
  location: "Hosur, Tamil Nadu, India",
  collegeLocation: "Coimbatore, India",
  email: "anuranjankathiravan2005@gmail.com",
  phone: "+91 9025866856",
  phoneHref: "tel:+919025866856",
  linkedin: "https://www.linkedin.com/in/anuranjan-mk-640a64395",
  github: "https://github.com/Anuranjan6891",
  instagram: "https://www.instagram.com/___anuranjan_/",
  portfolioUrl: "https://portfolio-c344b.web.app",
};

export const skillGroups = [
  {
    title: "Frontend Development",
    subtitle: "Interactive & Responsive UI",
    skills: [
      "React.js",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Responsive Web Design",
    ],
  },
  {
    title: "Backend & Databases",
    subtitle: "APIs, Services & Data Storage",
    skills: [
      "Java",
      "Spring Boot",
      "Node.js",
      "Express",
      "MongoDB",
      "SQL",
      "Firebase",
    ],
  },
  {
    title: "Engineering & Tools",
    subtitle: "Workflow, Architecture & Quality",
    skills: [
      "Git & GitHub",
      "API & Data Flow Mapping",
      "Application Testing",
      "Data Structures & Algorithms",
    ],
  },
  {
    title: "Design & Collaboration",
    subtitle: "UI/UX & Team Operations",
    skills: [
      "Figma",
      "Wireframing & Prototyping",
      "Team Coordination",
      "Problem Solving",
    ],
  },
];

export const experienceData = [
  {
    role: "Frontend Development Intern",
    company: "Crescent InfoTech",
    period: "May 2026 – Jun 2026",
    exactDates: "14/05/2026 – 25/06/2026",
    type: "Internship",
    highlights: [
      "Developed interactive frontend features to improve navigation clarity and usability across devices.",
      "Designed responsive user journeys and pages for a textile e-commerce website.",
      "Contributed to backend planning by mapping application data flows, API requirements, and database structure; supported testing to identify potential application risks.",
    ],
    tech: ["React.js", "HTML/CSS", "JavaScript", "Testing"],
  },
];

export const educationData = [
  {
    degree: "B.Tech Information Technology",
    institution: "Sri Krishna College of Engineering and Technology",
    location: "Coimbatore, India",
    period: "2023 – 2027",
  },
  {
    degree: "Class XII (12th)",
    institution: "Maharishi Vidya Mandir",
    location: "Hosur, India",
    period: "2023",
    score: "Higher Secondary",
  },
  {
    degree: "Class X (10th)",
    institution: "Maharishi Vidya Mandir",
    location: "Hosur, India",
    period: "2020",
    score: "Secondary School",
  },
];

export const workshopsData = [
  {
    title: "MERN Stack Workshop",
    organizer: "Ampyo Tech, Coimbatore",
    focus: "Full-stack web development with MongoDB, Express, React, and Node.js",
  },
  {
    title: "Data Engineering & Analytics Workshop",
    organizer: "CDW",
    focus: "Data pipelines, structured analytics workflows, and engineering concepts",
  },
];

export const projectsData = [
  {
    id: "agentshield",
    title: "AgentShield",
    subtitle: "Policy & Privacy Gateway for AI Agents",
    category: "fullstack",
    categoryLabel: "Full-Stack & Security",
    imgUrl: projImg2,
    summary:
      "Full-stack security gateway that intercepts AI-agent tool requests and evaluates actions against configurable security policies.",
    highlights: [
      "Developed a full-stack security gateway to intercept AI-agent tool requests and evaluate actions based on configurable security policies.",
      "Implemented contextual authorization, tool-level access control, PII detection and redaction, and human approval workflows for high-risk actions.",
      "Built a real-time audit dashboard to track agent activities, security decisions, approvals, and policy violations.",
    ],
    tech: ["React.js", "Node.js", "Express", "MongoDB", "Spring Boot"],
  },
  {
    id: "nalam",
    title: "NALAM WebSite",
    subtitle: "Elderly Care & Local Assistance Platform",
    category: "web",
    categoryLabel: "Web Platform",
    imgUrl: projImg1,
    liveUrl: "https://nalam-2bd9a.web.app",
    summary:
      "Web platform helping families discover trusted caregiving and local assistance services for elderly individuals.",
    highlights: [
      "Designed and developed a web platform to help families discover caregiving and local assistance services for elderly individuals.",
      "Created user flows for exploring services, viewing caregiver information, reviewing trust and safety details, and initiating service requests.",
      "Built a simple, responsive interface to streamline service discovery and assistance selection.",
    ],
    tech: ["React.js", "JavaScript", "Firebase", "CSS"],
  },
  {
    id: "classguard",
    title: "ClassGuard",
    subtitle: "Smart Classroom Management Platform",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    imgUrl: projImg4,
    summary:
      "Centralized classroom management platform connecting academic activities, student records, and parent-teacher communication.",
    highlights: [
      "Developed a centralized classroom management platform to organize academic activities, student information, and parent-teacher communication.",
      "Designed structured workflows that enable teachers and parents to access and share relevant student-related updates.",
      "Streamlined school-parent coordination by bringing classroom activities, academic updates, and communication into one platform.",
    ],
    tech: ["React.js", "Spring Boot", "SQL"],
  },
  {
    id: "music-clone",
    title: "Music Clone App",
    subtitle: "Responsive Music Player Application",
    category: "web",
    categoryLabel: "Frontend",
    imgUrl: projImg3,
    summary:
      "Responsive music player interface featuring interactive playback controls, dynamic song management, and clean visual design.",
    highlights: [
      "Developed a responsive music player interface with interactive playback controls and dynamic song management.",
      "Implemented JavaScript functionality for play, pause, next, previous, progress tracking, and volume adjustment.",
      "Designed a clean, modern user interface using HTML and CSS to deliver an engaging music-listening experience.",
    ],
    tech: ["React.js", "JavaScript", "CSS"],
  },
];
