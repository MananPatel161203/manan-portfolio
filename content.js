/*
 * ─────────────────────────────────────────────────────────────
 *  ALL TEXT, LINKS AND IMAGES FOR THE SITE LIVE IN THIS FILE.
 *  Edit the words between the quotes, save, and refresh the page.
 *
 *  Small formatting helpers you can use inside any bullet or answer:
 *    [[some words]]      → shows the words in TEAL CAPITALS (a highlight)
 *    [label](https://…)  → turns "label" into a link
 *
 *  Paths (photo, résumé) must NOT start with "/" — GitHub Pages
 *  needs them relative to index.html.
 * ─────────────────────────────────────────────────────────────
 */
const content = {
  name: "Manan Patel",
  role: "Computer Science Graduate Student",
  location: "Dallas, TX",
  timezone: "America/Chicago",
  email: "mspatel031003@gmail.com",
  phone: "",
  showPhone: false, // true = show the phone number in the Contact section
  links: {
    linkedin: "https://www.linkedin.com/in/manan-patel-90954a229",
    github: "https://github.com/MananPatel161203",
    resume: "Manan-Patel-Resume.pdf",
  },
  photo: "manan.jpg",
  photoAlt: "Manan Patel smiling, wearing a black HackUTA t-shirt",

  // Browser-tab title
  pageTitle: "Manan Patel — Computer Science Graduate Student",

  // Top menu: each link opens a separate HTML page.
  nav: [
    { label: "Home", href: "index.html" },
    { label: "About", href: "about.html" },
    { label: "Experience", href: "experience.html" },
    { label: "Projects", href: "projects.html" },
    { label: "Skills", href: "skills.html" },
    { label: "Education", href: "education.html" },
    { label: "Contact", href: "contact.html" },
  ],

  // Small labels used around the site
  ui: {
    letsTalk: "Let's Talk",
    resume: "Download résumé",
    scrollDown: "Meet Manan →",
    openProject: "Open project",
    builtWith: "Built with",
    dragHint: "Drag or scroll",
    tileCode: "MP-26",
    tileRegion: "TX",
  },

  hero: {
    line1: "Manan",
    line2: "Patel.",
    subline: "M.S. Computer Science at UT Arlington",
    // icon: connector | database | monitor | cloud     color: cream | salmon | blue | sea
    tiles: [
      { label: "Software development", icon: "monitor", color: "cream", href: "experience.html", detail: "Development, debugging & testing" },
      { label: "Databases", icon: "database", color: "salmon", href: "projects.html", detail: "SQL, modeling & analytics" },
      { label: "Data & cloud", icon: "cloud", color: "blue", href: "skills.html", detail: "Data engineering & cloud tools" },
      { label: "Systems & automation", icon: "connector", color: "sea", href: "projects.html#flowsync", detail: "FlowSync: APIs, queues & workflows" },
    ],
  },

  about: {
    eyebrow: "Who am I?",
    text: "I'm an M.S. Computer Science student at UT Arlington with software development internship experience and a foundation in Python, Java and SQL. My latest project, FlowSync, simulates business integrations with REST APIs, asynchronous processing, retry handling and an interactive monitoring dashboard. I also build relational databases and data-driven applications. I'm interested in software engineering, integration, data engineering and analytics opportunities where I can solve practical problems.",
  },

  experienceSection: {
    eyebrow: "Experience",
    line1: "Where I've been",
    line2: "putting in the work",
  },

  // Newest first. Add or remove { … } blocks to add or remove roles.
  experience: [
    { title: "Graduate Teaching Assistant", org: "The University of Texas at Arlington", location: "Arlington, TX", dates: "Aug 2026 – Present",
      bullets: ["Support accounting faculty with [[course delivery]], grading, student guidance, and classroom activities.",
                "Maintain accurate [[grade records]], course materials, and coordination for assignments and exams."] },
    { title: "Student Administrative Assistant", org: "The University of Texas at Arlington", location: "Arlington, TX", dates: "Apr 2026 – Aug 2026",
      bullets: ["Maintained [[inventory records]], entered maintenance-part data, and tracked stock movement through UTA's work-order system.",
                "Supported [[logistics workflows]] by processing inventory, distributing materials, and coordinating campus deliveries."] },
    { title: "Cashier", org: "Einstein Bros. Bagels", location: "Arlington, TX", dates: "Aug 2025 – Jan 2026",
      bullets: ["Processed [[cash and card transactions]] accurately and resolved routine customer issues in a high-volume environment."] },
    { title: "Teaching Assistant", org: "Aris Overseas", location: "Anand, India", dates: "Dec 2024 – Jul 2025",
      bullets: ["Supported instruction, [[tutoring]], assignment evaluation, student feedback, and academic-material organization."] },
    { title: ".NET Intern", org: "Net Galaxy", location: "Anand, India", dates: "Dec 2024 – Apr 2025",
      bullets: ["Developed and supported [[.NET application features]] using secure coding and maintainable design practices.",
                "Participated in requirements analysis, debugging, testing, and task planning to support reliable software delivery.",
                "Automated repetitive workflows through scripting, reducing manual effort and [[improving team productivity by 20%]]."] },
    { title: "Software Development Intern", org: "Tatvasoft", location: "Ahmedabad, India", dates: "May 2024 – Jun 2024",
      bullets: ["Assisted with application development, [[debugging]], feature enhancement, issue resolution, and software testing.",
                "Collaborated with senior developers to improve [[code quality]] and support on-time project delivery."] },
  ],

  projectsSection: {
    eyebrow: "Projects",
    line1: "Things I've built",
    line2: "with data and code",
  },

  // Card colours cycle cream → salmon → blue → sea. Add  color: "blue"  to force one.
  // Add  href: "https://…"  to show an "Open project" link; leave it out to hide the link.
  projects: [
    { id: "flowsync", title: "FlowSync — Event-Driven Integration Monitoring Platform", tech: ["Python", "FastAPI", "SQLite", "JavaScript", "Pytest"],
      color: "cream", linkLabel: "View GitHub",
      description: "REST APIs for simulated order, payment and inventory events, with a persistent queue and bulk ingestion of up to 100 events per request. Includes deduplication, exponential-backoff retries, failed-event replay, API-key protection, a five-page dashboard with analytics and CSV export, plus 26 backend tests and GitHub Actions CI.",
      href: "https://github.com/MananPatel161203/flowsync" },
    { title: "Topgolf-Style Management Database", color: "salmon", tech: ["SQL", "Oracle", "Data Modeling"],
      description: "Relational database for bookings, bays, memberships, payments and analytics. Normalized EER schema with keys, constraints and indexes; 1,000+ records loaded; joins, CTEs and window functions for revenue, utilization and customer reporting." },
    { title: "Real-Time Posture Detection", color: "blue", tech: ["Python", "OpenCV", "MediaPipe"],
      description: "Computer-vision app that tracks body landmarks in live video, computes joint angles and spinal alignment, and gives immediate ergonomic feedback.",
      href: "https://github.com/MananPatel161203/Posture-detection" },
    { title: "E-Challan Automation with GPS", color: "sea", tech: ["Arduino Uno", "Raspberry Pi", "HTML", "CSS"],
      description: "GPS-enabled traffic monitoring that detects speed violations and triggers automated SMS challan notifications through a hardware-to-web workflow." },
    { title: "AKM Car Rental Website", color: "cream", tech: ["HTML", "CSS", "PHP"],
      description: "Full-stack car-rental platform with vehicle browsing, booking workflows and online-payment support." },
  ],

  // Questions in the Skills section.
  //   show: "skills" | "training" | "education" | "certifications"  → fills the answer from the lists below
  //   answer: "…"                                                     → your own text instead
  faq: {
    eyebrow: "Quick answers",
    line1: "What recruiters",
    line2: "usually ask",
    items: [
      { question: "What does Manan work with?", show: "skills" },
      { question: "Where did he study?", show: "education" },
      { question: "What certifications and training has he completed or started?", show: "certifications" },
    ],
  },

  skills: {
    "Programming": ["Python", "Java", "SQL", "R", "HTML", "CSS", "JavaScript", "PHP"],
    "Backend Development": ["FastAPI", "REST APIs", "JSON", ".NET", "Asynchronous Processing", "API-Key Authentication"],
    "Databases": ["SQLite", "Oracle SQL", "Relational Design", "ER/EER Modeling", "Normalization", "Primary/Foreign Keys", "Constraints", "Indexing", "SQL Queries"],
    "Software Engineering": ["Debugging", "Testing", "Pytest", "GitHub Actions", "Requirements Analysis", "Technical Documentation", "Secure Coding", "Performance Optimization"],
    "Tools & Platforms": ["Oracle SQL Developer", "Git", "GitHub", "VS Code", "Docker (configuration)", "Tableau", "Power BI", "Hadoop", "Spark", "GCP", "Boomi AtomSphere (coursework)"],
    "Systems & Automation": ["System Integration", "Workflow Automation", "Connectors", "Data Mapping", "Data Transformation", "Data Validation", "Error Handling", "Integration Testing", "Monitoring", "Deduplication", "Retry Handling", "CSV Export"],
  },

  training: {
    title: "Boomi Software Integration Coursework",
    status: "In progress",
    text: "Learning [[Boomi AtomSphere]] integration fundamentals — integration processes, connectors, document flow, data mapping, transformation, validation, error handling, testing, deployment and monitoring — and connecting applications, databases, APIs and file-based data sources through integration workflows.",
  },

  education: [
    { degree: "Master of Science in Computer Science", school: "University of Texas at Arlington", location: "Arlington, TX", dates: "2025 – Present",
      note: "Coursework: Database Systems, Data Mining, Cloud Data Analytics, Cloud Computing & Big Data" },
    { degree: "Bachelor of Science in Information Technology", school: "A.D. Patel Institute of Technology", location: "Gujarat, India", dates: "2021 – 2025",
      note: "GPA: 3.41" },
  ],

  certifications: [
    "Data Transformation in the Cloud — Google",
    "Big Data with Spark & Hadoop — IBM",
    "Data Engineering with Hadoop, Spark & Snowflake — Duke University",
    "Programming in Python — Meta",
    "Boomi Software Integration (coursework in progress)",
  ],

  contact: {
    eyebrow: "Contact",
    heading: "Have a role or a project in mind?",
    text: "Interested in entry-level software development, integration engineering, data engineering and analytics opportunities.",
  },
};
