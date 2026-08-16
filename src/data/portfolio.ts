import cricketiqImg from "@/assets/project-cricketiq.jpg";
import crimeImg from "@/assets/project-crime.jpg";
import fintrackImg from "@/assets/project-fintrack.jpg";

export const profile = {
  name: "Puvvadi Venkata Mani Sankar",
  shortName: "Sankar",
  initials: "VMS",
  label: "SOFTWARE DEVELOPER • PYTHON • AI • BACKEND",
  headline: "Building Intelligent Software That Solves Real-World Problems",
  role: "Software Developer | Python Developer | AI & Backend Enthusiast",
  summary:
    "Final-year Computer Science Engineering student with hands-on experience building full-stack applications, backend systems, database-driven platforms, and AI-powered solutions using Python, Flask, SQL, and JavaScript.",
  about:
    "I am a final-year Computer Science Engineering student focused on software development, backend engineering, databases, and AI-powered applications. I enjoy turning real-world problems into practical software solutions and have experience working across the stack, from database design and REST APIs to frontend development and deployment.",
  email: "puvvadivenkatamanisankar@gmail.com",
  phone: "+91-8143156528",
  linkedin: "https://linkedin.com/in/puvvadi-venkata-mani-sankar",
  linkedinLabel: "linkedin.com/in/puvvadi-venkata-mani-sankar",
  github: "https://github.com/venkatamanisankar",
  githubLabel: "github.com/venkatamanisankar",
  // Replace this file to update the downloadable resume.
  resumePath: "/assets/resume/Sankar_Resume.pdf",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const aboutCards = [
  {
    title: "Backend Development",
    description: "Python, Flask, REST APIs and SQLAlchemy",
    icon: "server",
  },
  {
    title: "Database Engineering",
    description: "MySQL, SQLite, relational database design and SQL",
    icon: "database",
  },
  {
    title: "AI & Data",
    description: "Machine learning, Pandas, Matplotlib and data-driven applications",
    icon: "brain",
  },
] as const;

export const experiences = [
  {
    role: "AI & Python Developer Intern",
    company: "Iktara Technologies",
    period: "June 2026 – July 2026",
    description:
      "Worked on CricketIQ Live, a cricket analytics platform built using Python, Flask and MySQL.",
    achievements: [
      "Built a live cricket analytics platform using real-time cricket API data",
      "Developed a machine learning model to predict team win probability during live matches",
      "Set up a MySQL database storing and querying over 3.9 million ball-by-ball records",
      "Deployed the application using Render and Railway",
      "Used Git and GitHub for development workflow",
    ],
    highlight: { value: "3.9M+", caption: "ball-by-ball records" },
    tags: [] as string[],
  },
  {
    role: "Web Development Intern",
    company: "InternPe",
    period: "October 2024 – November 2024",
    description:
      "Built four JavaScript projects of increasing difficulty and strengthened practical frontend and API development skills.",
    achievements: ["Calculator", "To-do List", "Quiz App", "Weather App"],
    achievementsLabel: "Projects completed",
    highlight: null,
    tags: ["DOM manipulation", "Event handling", "Asynchronous API integration"],
  },
];

export const skillGroups = [
  { title: "Programming", skills: ["Python", "SQL", "JavaScript"] },
  {
    title: "Web & Backend",
    skills: ["Flask", "REST API", "SQLAlchemy", "HTML5", "CSS3"],
  },
  { title: "Databases", skills: ["MySQL", "SQLite"] },
  { title: "Data & Visualization", skills: ["Pandas", "Matplotlib", "Chart.js"] },
  {
    title: "Tools & Deployment",
    skills: ["Git", "GitHub", "Render", "Railway", "Cloud Deployment"],
  },
];

export type Project = {
  id: string;
  title: string;
  subtitle?: string;
  status?: string;
  featured?: boolean;
  image: string;
  imageAlt: string;
  description: string;
  tech: string[];
  features: string[];
  metric?: { value: string; caption: string };
  contribution: string;
  // Links are intentionally empty placeholders — add real URLs here later.
  githubUrl?: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    id: "cricketiq-live",
    title: "CricketIQ Live",
    subtitle: "AI-Powered Cricket Analytics Platform",
    featured: true,
    image: cricketiqImg,
    imageAlt:
      "Dark analytics dashboard concept with live charts and a win-probability gauge",
    description:
      "Full-stack cricket analytics application that displays live scores, venue analytics, and AI-based win probability predictions using real-time match data.",
    tech: ["Python", "Flask", "MySQL", "JavaScript", "Chart.js"],
    features: [
      "Live cricket scores",
      "Real-time match data",
      "AI-based win probability prediction",
      "Venue analytics",
      "MySQL database",
      "3.9M+ ball-by-ball records",
      "Data visualization",
      "Cloud deployment",
    ],
    metric: { value: "3.9M+", caption: "Records" },
    contribution:
      "Built during my AI & Python Developer internship at Iktara Technologies: developed the Flask backend and real-time cricket API integration, designed the MySQL database storing and querying over 3.9 million ball-by-ball records, built the machine learning win-probability model, and deployed the application using Render and Railway.",
  },
  {
    id: "crime-intelligence",
    title: "Crime Intelligence & Predictive Analytics System",
    status: "Ongoing",
    image: crimeImg,
    imageAlt: "Abstract dark city grid with blue and violet hotspot clusters",
    description:
      "Crime intelligence platform designed around a relational database for crime reports, offender records, victim details, and evidence.",
    tech: ["Python", "MySQL", "Flask", "SQLAlchemy", "Chart.js"],
    features: [
      "Relational database design",
      "Crime report management",
      "SQL joins",
      "Views",
      "Stored procedures",
      "Triggers",
      "Crime pattern analysis",
      "Hotspot identification",
      "Repeat offender identification",
      "Dashboard visualization",
      "PDF reporting",
    ],
    contribution:
      "Designing the relational database schema for crime reports, offender records, victim details and evidence, and implementing SQL joins, views, stored procedures and triggers alongside the Flask application layer and dashboard visualization. Development is ongoing.",
  },
  {
    id: "fintrack",
    title: "FinTrack",
    subtitle: "Smart Family Expense Management System",
    image: fintrackImg,
    imageAlt: "Dark expense dashboard concept with donut and bar charts",
    description:
      "Web application for managing personal and family expenses with separate access for the account owner and family members.",
    tech: ["Python", "Flask", "SQLite", "SQLAlchemy", "Chart.js"],
    features: [
      "Personal and family expense management",
      "Separate logins",
      "Category-wise budgets",
      "Shared family expenses",
      "Expense charts",
      "PDF reports",
      "Modular backend architecture",
    ],
    contribution:
      "Built the full application: modular Flask backend with SQLAlchemy models over SQLite, separate logins for the account owner and family members, category-wise budgets, shared family expenses, chart-based reporting and PDF report generation.",
  },
];

export const certifications = [
  {
    name: "Introduction to Generative AI – Artificial Intelligence and Machine Learning",
    issuer: "National Skill Development Corporation",
    year: "2026",
  },
  {
    name: "Analyzing and Visualizing Data with Python",
    issuer: "Udemy",
    year: "2026",
  },
  {
    name: "Introduction to Programming Using Python",
    issuer: "National Skill Development Corporation",
    year: "2026",
  },
  {
    name: "MTA: Introduction to Programming Using JavaScript",
    issuer: "Cisco Networking Academy",
    year: "2025",
  },
  {
    name: "Introduction to Programming Using HTML and CSS",
    issuer: "Cisco Networking Academy",
    year: "2025",
  },
];

export const education = [
  {
    institution: "Dhanalakshmi Srinivasan University",
    location: "Trichy, Tamil Nadu",
    degree: "B.Tech in Computer Science and Engineering",
    period: "2023 – 2027",
    score: "CGPA: 7.42",
    status: "Final Year / Currently Pursuing",
  },
  {
    institution: "SR Junior College",
    location: "Nellore, Andhra Pradesh",
    degree: "Higher Secondary",
    period: "2021 – 2023",
    score: "91.8%",
  },
  {
    institution: "Care E.M. High School",
    location: "Nellore, Andhra Pradesh",
    degree: "SSC",
    period: "2020 – 2021",
    score: "95.8%",
  },
];

export const achievements = [
  "Participant, IEEE Technical Events, Dhanalakshmi Srinivasan University",
];
