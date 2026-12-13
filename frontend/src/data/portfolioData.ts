import type { PortfolioData } from "../types/portfolio";

export const PORTFOLIO_DATA = {
  hero: {
    greeting: "Hi, I'm",
    name: "Shivam Kumar",
    role: "SOFTWARE ENGINEER | FULL-STACK DEVELOPER",
    headline: "Full-stack systems engineered for low latency and clean execution.",
    intro:
      "I architect end-to-end web applications, event-driven APIs, and applied NLP/ML pipelines using React, Node.js, FastAPI, and SQL/NoSQL databases.",
    supporting:
      "From booking workflows and NLP-powered resume analysis to authenticated APIs, I work across the interface, backend, and data layer.",
    // availability:
    //   "Open to Software Engineer Intern, SDE, Full-Stack, and entry-level roles. Graduating March 2027.",
    resumePath: "/resume.pdf",
  },
  about: {
    paragraphs: [
      "Final-year B.Tech CSE student at GGV Bilaspur with a strong grip on DSA, DBMS, OS, and Networks, focused on turning core CS concepts into working software.",
      // "Diving deeper into system design and backend architecture while looking for SDE / Full-Stack opportunities to ship real-world products.",
    ],
  },
  skills: [
    {
      category: "Programming languages",
      skills: ["Java", "Python", "JavaScript (ES6+)", "SQL", "C"],
    },
    {
      category: "Frontend development",
      skills: ["React.js", "Next.js", "CSS3", "Tailwind CSS", "Redux Toolkit", "Context API"],
    },
    {
      category: "Backend development",
      skills: ["Node.js", "Express.js", "FastAPI", "RESTful APIs", "JWT Authentication", "WebSocket"],
    },
    {
      category: "AI & machine learning",
      skills: ["Machine Learning", "NLP", "TensorFlow", "LSTM", "Sentence Transformers", "Pandas", "NumPy"],
    },
    {
      category: "Databases",
      skills: ["MongoDB", "MySQL", "SQLite", "Database Schema Design"],
    },
    {
      category: "CS fundamentals & tools",
      skills: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming",
        "DBMS",
        "Operating Systems",
        "Computer Networks",
        "Git",
        "GitHub",
        "Postman",
        "VS Code",
      ],
    },
  ],
  experience: [
    {
      id: "inamigos",
      title: "Web Development Intern",
      organization: "InAmigos Foundation",
      type: "Internship",
      duration: "May 2026",
      overview:
        "Built modular, responsive React.js UI components with consistent cross-browser behavior.",
      highlights: [
        "Developed reusable React.js components using JavaScript, HTML5, and CSS3.",
        "Optimized responsive layouts across mobile and desktop viewports.",
        "Resolved UI bugs and collaborated within a shared team codebase.",
      ],
      technologies: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3"],
    },
    {
      id: "jpmorgan",
      title: "Software Engineering Job Simulation",
      organization: "JPMorgan Chase & Co. (via Forage)",
      type: "Virtual Job Simulation",
      duration: "January 2026",
      overview:
        "Built a layered financial backend workflow using REST APIs, MVC, and event-driven queues.",
      highlights: [
        "Implemented Controller-Service-Repository architecture with RESTful endpoints.",
        "Integrated Apache Kafka messaging queues and an H2 in-memory database.",
        "Validated API contracts and request payloads using Postman.",
      ],
      technologies: ["REST APIs", "Apache Kafka", "H2 Database", "MVC Architecture", "Postman"],
    },
  ],
  projects: [
    {
      id: "equalirio",
      title: "Equalirio",
      tagline: "Full-stack hotel booking platform with guest and admin workflows.",
      badge: "Full-Stack",
      category: "Full-Stack",
      description:
        "A full-stack hotel booking platform featuring suite availability checks, real-time pricing, a multi-step reservation flow, Google OAuth login, and an admin dashboard for managing bookings and property listings.",
      problem:
        "Booking a room involves connected steps (selecting suites, checking dates, calculating dynamic pricing, confirming), while property managers need centralized operational control.",
      solution:
        "Built a unified full-stack application where guest reservation flows and administrative operations share one backend and database, secured via role-based access control.",
      features: [
        "Real-time suite availability checks and dynamic pricing calculation",
        "Multi-step reservation workflow with guest reviews and dining reservations",
        "Dual authentication supporting both JWT and Google OAuth sign-in",
        "Role-based access control separating guest flows from admin management tools",
      ],
      architecture: {
        frontend: "React.js, Tailwind CSS",
        backend: "Node.js, Express.js, REST APIs",
        database: "MongoDB",
        authOrMl: "JWT, Google OAuth, RBAC",
      },
      stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Google OAuth", "Tailwind CSS"],
      githubUrl: "https://github.com/shivamkumar1104/EQUALIRIO",
      liveUrl: "https://equalirio.onrender.com",
    },
    {
      id: "resumeiq",
      title: "ResumeIQ",
      tagline: "NLP-powered resume analyzer for job-description fit and ATS readiness.",
      badge: "Full-Stack + NLP",
      category: "Full-Stack",
      description:
        "A full-stack resume analyzer that parses PDF and DOCX resumes, evaluates semantic similarity against job descriptions using NLP, and delivers an ATS-style skill-gap report.",
      problem:
        "Candidates often submit applications without knowing why their resume fails ATS filters or which domain keywords are missing for a specific role.",
      solution:
        "Developed an automated parsing and semantic analysis pipeline that compares resume content against target job descriptions and surfaces actionable edits.",
      features: [
        "Automated text extraction from both PDF and DOCX resume formats",
        "Semantic similarity scoring and keyword matching via Sentence Transformers",
        "ATS compliance checks and structured skill-gap diagnostics",
        "Interactive React.js dashboard presenting actionable improvement recommendations",
      ],
      architecture: {
        frontend: "React.js",
        backend: "Python, FastAPI, REST APIs",
        authOrMl: "NLP, Sentence Transformers",
      },
      stack: ["Python", "FastAPI", "React.js", "NLP", "Sentence Transformers"],
      githubUrl: "https://github.com/shivamkumar1104/Resume_IQ",
      liveUrl: "https://resume-iq-frontend-zvqb.onrender.com",
    },
    {
      id: "palm-oil-simulator",
      title: "Palm-Oil Tariff Simulator",
      tagline: "LSTM time-series forecasting model for tariff and economic impact analysis.",
      badge: "SIH 2025 National Finalist",
      category: "AI / ML",
      description:
        "A six-member team project that forecasts market trends using an LSTM deep learning model to evaluate the economic impact of palm-oil tariff policy changes.",
      problem:
        "Policymakers and analysts need data-driven projections to understand how shifts in import/export tariffs impact commodity pricing and domestic markets.",
      solution:
        "Engineered a time-series forecasting pipeline trained on historical market datasets to simulate tariff scenarios and project downstream market trends.",
      features: [
        "Deep learning LSTM time-series forecasting model",
        "Historical commodity data preprocessing and feature engineering",
        "Iterative model validation, testing, and error debugging",
      ],
      architecture: {
        backend: "Python Data Pipeline",
        authOrMl: "TensorFlow, LSTM, Pandas, NumPy",
      },
      stack: ["Python", "TensorFlow", "LSTM", "Pandas", "NumPy"],
    },
  ],
  achievements: [
    {
      id: "sih-2025",
      credentialId: "SIH-2025-FINALIST",
      title: "National Grand Finalist: Smart India Hackathon 2025",
      issuer: "Ministry of Education, Government of India",
      year: "2025",
    },
    {
      id: "dsa-cp",
      credentialId: "LC-HR-300",
      title: "300+ DSA Problems Solved & 5-Star Problem Solving",
      issuer: "LeetCode (Java) & HackerRank (Python)",
      year: "Ongoing",
    },
    {
      id: "cdac-security",
      credentialId: "1647/336689/CG/(26)/2025",
      title: "Ethical Hacking & Penetration Testing Certification",
      issuer: "C-DAC Noida",
      year: "2025",
      credentialPath: "/certificates/cdac-ethical-hacking-training.pdf",
    },
    {
      id: "gcp-genai",
      credentialId: "GDSC-GGV-2024",
      title: "Google Cloud Generative AI Study Jams",
      issuer: "Google Developer Student Clubs (GDSC) GGV",
      year: "2024",
    },
    {
      id: "letsupgrade-dsa",
      credentialId: "LU-DSA-CPP-2024",
      title: "DSA with C++ Bootcamp",
      issuer: "LetsUpgrade",
      year: "Certificate",
      credentialPath: "/certificates/dsa-cpp-bootcamp.pdf",
    },
    {
      id: "coding-ninjas-genai",
      credentialId: "CN-IITB-GENAI-2025",
      title: "Top 5 GenAI Projects to Crack 25 LPA+ Roles in 2026",
      issuer: "Coding Ninjas × AI Community, IIT Bombay",
      year: "Certificate",
      credentialPath: "/certificates/genai-projects-webinar.pdf",
    },
    {
      id: "inamigos-graphic-design-selection",
      credentialId: "jels7nd5um_",
      title: "Graphic Design Internship Selection",
      issuer: "Internshala · InAmigos Foundation",
      year: "Certificate",
      credentialPath: "/certificates/internshala-graphic-design-selection.pdf",
    },
    {
      id: "inamigos-graphic-design",
      credentialId: "U 8530 OCT 2020 NPL 010641",
      title: "Graphic Design Internship",
      issuer: "InAmigos Foundation",
      year: "Certificate",
      credentialPath: "/certificates/inamigos-graphic-design-internship.pdf",
    },
    {
      id: "ggv-graphic-design-workshop",
      credentialId: "GGV-IIIE-GD-2024",
      title: "Graphic Design Workshop",
      issuer: "IIIE Student Chapter, Guru Ghasidas Vishwavidyalaya",
      year: "Certificate",
      credentialPath: "/certificates/ggv-graphic-design-workshop.pdf",
    },
    {
      id: "gfg-ai-ml-workshop",
      credentialId: "1d543d14c411466e9ec2ac264173ab5a",
      title: "AI & ML Roadmap Technical Workshop",
      issuer: "GeeksforGeeks",
      year: "Certificate",
      credentialPath: "/certificates/gfg-ai-ml-workshop.pdf",
    },
    {
      id: "inamigos-web-development",
      credentialId: "U85300CT2020NPL010641",
      title: "Web Development Internship",
      issuer: "InAmigos Foundation",
      year: "2026",
      credentialPath: "/certificates/inamigos-web-development-internship.pdf",
    },
  ],
  education: {
    institution: "Guru Ghasidas Vishwavidyalaya, Bilaspur, Chhattisgarh",
    degree: "Bachelor of Technology (B.Tech) in Computer Science and Engineering",
    duration: "July 2023 – March 2027",
    cgpa: "7.7 / 10",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems (DBMS)",
      "Operating Systems",
      "Computer Networks",
    ],
  },
  profiles: [
    {
      platform: "GitHub",
      url: "https://github.com/shivamkumar1104",
      handle: "@shivamkumar1104",
      stat: "Source code & full-stack repositories",
    },
    {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/shivam-kumar-563680292",
      handle: "Shivam Kumar",
      stat: "Experience, network & updates",
    },
    {
      platform: "LeetCode",
      url: "https://leetcode.com/u/Shivamkumar1104/",
      handle: "Shivamkumar1104",
      stat: "300+ DSA problems solved in Java",
    },
  ],
  contact: {
    heading: "Let's build something together",
    subheading:
      "I'm looking for software engineering internships and entry-level roles. If you have an opening, a project, or a question about my work, send me a message and I'll reply as soon as I can.",
    email: "shivamkumaar2004@gmail.com",
    phone: "+91-7493056960",
    location: "Bilaspur, Chhattisgarh, India",
  },
} satisfies PortfolioData;
