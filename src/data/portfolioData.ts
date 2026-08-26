import { SkillCategory, ExperienceItem, WorkflowStep } from '../types';

export const personalInfo = {
  name: "Ajay Kumar",
  occupation: "Full Stack Developer",
  email: "coderajay391@gmail.com",
  phone: "+91 9129578180",
  location: "Gorakhpur, Uttar Pradesh, India",
  github: "https://github.com/coderajay391",
  experienceYears: "1+ Years",
  currentWork: "Full Stack Developer at SpireX Foundation",
  bio: "I'm a Full Stack Developer with 1 year of professional experience building responsive, scalable, and user-focused web applications using modern frontend and backend technologies. I specialize in React.js, Node.js, Express.js, MongoDB, and modern web application development.",
  education: {
    degree: "B.Tech in Computer Science",
    institution: "JB Knowledge Park, Faridabad, Haryana",
    duration: "2019 – 2023",
  },
  certification: {
    title: "Frontend Development",
    issuer: "SpireX Foundation",
  }
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", description: "Semantic markup & modern layouts" },
      { name: "CSS", description: "Tailwind CSS, Flexbox & Grid" },
      { name: "JavaScript", description: "ES6+, Async/Await, DOM manipulation" },
      { name: "React.js", description: "Hooks, Context, SPAs & Component architecture" },
    ]
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", description: "Server-side JavaScript runtime" },
      { name: "Express.js", description: "RESTful APIs & middleware architecture" },
    ]
  },
  {
    title: "Database",
    skills: [
      { name: "MongoDB", description: "NoSQL database design & aggregation" },
      { name: "Mongoose", description: "ODM modeling & schema validation" },
    ]
  },
  {
    title: "Authentication",
    skills: [
      { name: "JWT", description: "JSON Web Tokens & secure session auth" },
    ]
  },
  {
    title: "Tools & Ecosystem",
    skills: [
      { name: "npm", description: "Package management & scripts" },
      { name: "JSON", description: "Data interchange & serialization" },
      { name: "VS Code", description: "Primary IDE & debugging" },
      { name: "Antiravity", description: "Development environment & tools" },
    ]
  }
];

export const experienceData: ExperienceItem[] = [
  {
    company: "SpireX Foundation",
    role: "Full Stack Developer",
    period: "1 Year Experience (Current)",
    location: "Remote / India",
    description: [
      "Developing and maintaining modern full-stack web applications with responsive frontend interfaces and robust backend services.",
      "Building scalable RESTful APIs using Node.js and Express.js, integrating MongoDB databases with Mongoose schemas.",
      "Implementing secure user authentication and authorization workflows utilizing JWT tokens.",
      "Integrating frontend React.js components with backend APIs, ensuring optimal performance and seamless user experience.",
      "Writing clean, maintainable code, actively debugging issues, and continuously improving application reliability."
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript", "JWT", "Tailwind CSS"]
  }
];

export const workflowSteps: WorkflowStep[] = [
  {
    title: "Idea & Requirements",
    description: "Conceptualizing application architecture and user experience goals.",
    iconName: "Lightbulb"
  },
  {
    title: "UI/UX Design",
    description: "Creating responsive, accessible, and futuristic interface designs.",
    iconName: "Layout"
  },
  {
    title: "Frontend Development",
    description: "Building dynamic React.js components with smooth animations.",
    iconName: "Code"
  },
  {
    title: "Backend API",
    description: "Developing robust Node.js and Express.js RESTful endpoints.",
    iconName: "Server"
  },
  {
    title: "Database & Models",
    description: "Structuring MongoDB schemas and Mongoose data models.",
    iconName: "Database"
  },
  {
    title: "Authentication",
    description: "Securing routes and user sessions with JWT encryption.",
    iconName: "ShieldCheck"
  },
  {
    title: "Testing & Debugging",
    description: "Ensuring high code quality, performance, and cross-browser support.",
    iconName: "Cpu"
  },
  {
    title: "Deployment",
    description: "Deploying scalable web applications to production environments.",
    iconName: "Rocket"
  }
];

export const fallbackProjects = [
  {
    id: "1",
    name: "SpireX-Web-Portal",
    description: "A full-stack web application developed during work at SpireX Foundation featuring responsive React frontend and secure Node.js backend.",
    html_url: "https://github.com/coderajay391",
    stargazers_count: 12,
    language: "JavaScript",
    topics: ["react", "nodejs", "express", "mongodb", "tailwind"],
    updated_at: "2026-02-15T10:00:00Z"
  },
  {
    id: "2",
    name: "Fullstack-Auth-Dashboard",
    description: "Secure MERN stack dashboard application implementing JWT authentication, MongoDB data modeling, and interactive charts.",
    html_url: "https://github.com/coderajay391",
    stargazers_count: 8,
    language: "JavaScript",
    topics: ["jwt", "mongoose", "rest-api", "react"],
    updated_at: "2026-01-20T14:30:00Z"
  },
  {
    id: "3",
    name: "Modern-React-Portfolio",
    description: "Immersive 3D developer portfolio website built with React, Three.js, and Tailwind CSS showcasing professional work.",
    html_url: "https://github.com/coderajay391",
    stargazers_count: 15,
    language: "JavaScript",
    topics: ["threejs", "react", "framer-motion", "portfolio"],
    updated_at: "2026-02-24T09:15:00Z"
  },
  {
    id: "4",
    name: "MERN-TaskMaster-Pro",
    description: "A feature-rich task management system with real-time updates, REST endpoints, MongoDB storage, and role-based access control.",
    html_url: "https://github.com/coderajay391",
    stargazers_count: 19,
    language: "TypeScript",
    topics: ["mern", "express", "mongodb", "task-manager"],
    updated_at: "2026-02-18T12:00:00Z"
  },
  {
    id: "5",
    name: "ECommerce-API-Gateway",
    description: "High-performance REST API backend built with Node.js and Express for handling product catalogs, cart management, and secure JWT checkout flows.",
    html_url: "https://github.com/coderajay391",
    stargazers_count: 24,
    language: "JavaScript",
    topics: ["nodejs", "express", "ecommerce", "rest-api"],
    updated_at: "2026-02-10T16:45:00Z"
  },
  {
    id: "6",
    name: "React-Analytics-Dashboard",
    description: "Interactive data visualization dashboard featuring Recharts, custom KPI cards, dark mode UI, and live data synchronization.",
    html_url: "https://github.com/coderajay391",
    stargazers_count: 11,
    language: "TypeScript",
    topics: ["react", "recharts", "dashboard", "tailwind"],
    updated_at: "2026-01-05T09:30:00Z"
  }
];
