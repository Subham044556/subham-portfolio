export const PORTFOLIO_OWNER = {
  name: "Subham Biswas",
  shortName: "SUBHAM BISWAS",
  degree: "B.Tech in Industrial Design",
  institution: "NIT Rourkela",
  batch: "Batch of 2027",
  location: "Rourkela, India",
  timezone: "Asia/Kolkata",
  email: "subham04567@gmail.com",
  github: "https://github.com/Subham044556",
  githubHandle: "Subham044556",
  linkedin: "https://www.linkedin.com/in/subham-biswas-nit-rourkela",
  status: "Available for SDE, AI/ML & Product Design Roles",
};

export type WorkCategory = "Industrial & CAD" | "AI & Backend" | "Full-Stack";

export interface WorkCaseStudy {
  id: string;
  index: string;
  title: string;
  category: WorkCategory;
  categories: WorkCategory[];
  year: string;
  context: string;
  specBadge: string;
  ambientGlow: string;
  wireframeType: "harvesting-arm" | "heelmate" | "teachbetter" | "trimmer";
  summary: string;
  challenge: string;
  architecture: string;
  outcome: string;
  tags: string[];
}

export const WORK_CASE_STUDIES: WorkCaseStudy[] = [
  {
    id: "stem-cutting-harvesting-arm",
    index: "01",
    title: "Design and Development of a Stem-Cutting Robotic Harvesting Arm",
    category: "Industrial & CAD",
    categories: ["Industrial & CAD"],
    year: "2026",
    context: "Final-Year Industrial Design Capstone · NIT Rourkela",
    specBadge: "4-Cultivar Reach · Kinematic Shear",
    ambientGlow: "rgba(16, 48, 38, 0.45)",
    wireframeType: "harvesting-arm",
    summary:
      "Kinematic modeling, workspace reachability analysis, and end-effector CAD mechanism tailored for apples, oranges, peaches, and tomatoes.",
    challenge:
      "Automated fruit harvesting frequently bruises soft pericarp tissue or fails to isolate peduncles tucked behind dense canopy foliage.",
    architecture:
      "Derived Denavit-Hartenberg link parameters for canopy-clearance reachability and engineered a compact shear-grip end-effector CAD assembly with compliant contact pads.",
    outcome:
      "Validated collision-free workspace envelopes and stem-shearing torque margins across apples, oranges, peaches, and tomatoes prior to physical fabrication.",
    tags: ["Kinematic Modeling", "CAD Assembly", "End-Effector", "Mechanism Design"],
  },
  {
    id: "heelmate-smart-insole",
    index: "02",
    title: "HeelMate — Smart Modular Insole (Patent Filed)",
    category: "Industrial & CAD",
    categories: ["Industrial & CAD"],
    year: "2025",
    context: "Hardware & Embedded Firmware · Patent Filed",
    specBadge: "3x FSR Matrix · Haptic Gait Loop",
    ambientGlow: "rgba(58, 36, 18, 0.45)",
    wireframeType: "heelmate",
    summary:
      "Hardware and Arduino firmware utilizing 3 Force-Sensitive Resistors (FSRs) and haptic vibration feedback for dynamic gait correction and static load alerts, targeting plantar fasciitis and frequent foot pain.",
    challenge:
      "Sustained heel overloading and pronation asymmetry go unnoticed during daily standing and walking, compounding plantar fascia strain.",
    architecture:
      "Embedded 3 zone-mapped FSR sensors inside a modular elastomer insole connected to an Arduino microcontroller driving real-time load-threshold haptic actuators.",
    outcome:
      "Filed patent documentation covering modular sensor cartridge geometry and closed-loop static-load alert firmware.",
    tags: ["Arduino", "3x FSR Sensors", "Haptic Feedback", "Patent Filed"],
  },
  {
    id: "teachbetter-socratic-engine",
    index: "03",
    title: "TeachBetter AI — Socratic Tutoring & Grading Engine",
    category: "AI & Backend",
    categories: ["AI & Backend", "Full-Stack"],
    year: "2025",
    context: "Production AI Architecture · FastAPI + WebSockets",
    specBadge: "Async RAG · JSON-Schema Grading",
    ambientGlow: "rgba(20, 34, 74, 0.5)",
    wireframeType: "teachbetter",
    summary:
      "Asynchronous FastAPI and WebSocket Socratic tutoring architecture with RAG vector retrieval, Redis context caching, OpenAI API integration, and automated PyMuPDF JSON-Schema bulk PDF grading.",
    challenge:
      "Socratic tutoring requires low-latency conversational turns grounded in syllabus context while bulk exam grading demands deterministic rubric outputs.",
    architecture:
      "Combined streaming WebSocket handlers in FastAPI with Redis session state caching, vector-indexed curriculum retrieval, and PyMuPDF document extraction constrained by JSON-Schema validation.",
    outcome:
      "Delivered concurrent multi-turn Socratic sessions alongside reliable automated PDF evaluation pipelines.",
    tags: ["FastAPI", "WebSockets", "RAG", "Redis", "OpenAI API", "PyMuPDF"],
  },
  {
    id: "electric-beard-trimmer-redesign",
    index: "04",
    title: "Electric Beard Trimmer Redesign",
    category: "Industrial & CAD",
    categories: ["Industrial & CAD"],
    year: "2024",
    context: "Reverse Engineering & Surface CAD",
    specBadge: "3D Laser Scan · Snap-Fit Ergonomics",
    ambientGlow: "rgba(36, 42, 54, 0.5)",
    wireframeType: "trimmer",
    summary:
      "Reverse-engineering and CAD redesign from 3D laser scan data, integrating a rear concave silicone suction cup, fold-out hanging loop, and snap-fit comb.",
    challenge:
      "Existing trimmer housings lack vertical bathroom storage ergonomics and suffer from loose, high-wear comb retention tabs.",
    architecture:
      "Reconstructed Class-A housing surfaces over raw 3D laser mesh scans, adding an integrated rear concave silicone suction pocket, flush fold-out hanging loop, and cantilevered snap-fit comb.",
    outcome:
      "Produced fabrication-ready split-shell CAD assemblies balancing grip geometry, water shedding, and repeatable comb detents.",
    tags: ["3D Laser Scanning", "Reverse Engineering", "Surface CAD", "Snap-Fit Comb"],
  },
];

export interface ExperienceEntry {
  id: string;
  index: string;
  nodeLabel: string;
  shortYear: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  kind: string;
  schematic: "nit" | "baker-hughes" | "teachbetter" | "capstone";
  metrics: { label: string; value: number; suffix: string }[];
  summary: string;
  highlights: string[];
  stack: string[];
}

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: "nit-rourkela",
    index: "01",
    nodeLabel: "2023 · NIT Rourkela",
    shortYear: "2023",
    period: "2023 – 2027",
    role: "B.Tech in Industrial Design",
    organization: "National Institute of Technology (NIT) Rourkela",
    location: "Rourkela, India",
    kind: "Education",
    schematic: "nit",
    metrics: [
      { label: "Graduation Batch", value: 2027, suffix: "" },
      { label: "Fabrication Labs", value: 3, suffix: "x" },
      { label: "Render Target", value: 60, suffix: "fps" },
    ],
    summary:
      "Combining ergonomic product design, rapid prototyping (3D printing, CNC routing, laser cutting), and full-stack software engineering.",
    highlights: [
      "Executing mechanical CAD assemblies, kinematic modeling, and physical prototyping across additive, CNC, and laser-cut workflows.",
      "Bridging physical hardware sensing (Arduino, sEMG, FSRs) with full-stack TypeScript and Python systems.",
    ],
    stack: ["Industrial Design", "CAD", "3D Printing", "CNC Routing", "Laser Cutting", "Full-Stack"],
  },
  {
    id: "baker-hughes-hackathon",
    index: "02",
    nodeLabel: "2025 · Baker Hughes",
    shortYear: "2025",
    period: "2025",
    role: "Finalist",
    organization: "Baker Hughes Hackathon",
    location: "National Track",
    kind: "Competition",
    schematic: "baker-hughes",
    metrics: [
      { label: "Operating Regimes", value: 3, suffix: " Phases" },
      { label: "Telemetry Nodes", value: 21, suffix: " Ch" },
      { label: "Year", value: 2025, suffix: "" },
    ],
    summary:
      "Built Smart Sentry, a real-time industrial asset anomaly detection system using the NASA CMAPSS turbofan dataset and Grafana dashboards across startup, steady-state, and shutdown phases.",
    highlights: [
      "Trained phase-aware anomaly detection models over NASA CMAPSS turbofan multivariate sensor telemetry.",
      "Segmented asset health baselines across startup, steady-state, and shutdown regimes to reduce transient false alerts.",
      "Streamed residual health indices and sensor drift telemetry into live Grafana operational dashboards.",
    ],
    stack: ["Python", "Machine Learning", "NASA CMAPSS", "Grafana", "Time-Series Telemetry"],
  },
  {
    id: "teachbetter-ai",
    index: "03",
    nodeLabel: "2025 · TeachBetter AI",
    shortYear: "2025",
    period: "Aug 2025 – Oct 2025",
    role: "AI & Backend Intern",
    organization: "TeachBetter AI",
    location: "Remote",
    kind: "Internship",
    schematic: "teachbetter",
    metrics: [
      { label: "Tenure", value: 3, suffix: " Mos" },
      { label: "Transport", value: 100, suffix: "% Async" },
      { label: "Year", value: 2025, suffix: "" },
    ],
    summary:
      "Built async FastAPI + WebSocket Socratic AI tutor with RAG pipeline, OpenAI API, Redis context caching, and automated PDF grading pipeline (PyMuPDF + JSON-Schema validation).",
    highlights: [
      "Engineered asynchronous FastAPI WebSocket endpoints for real-time Socratic dialogue turns without blocking concurrent learner streams.",
      "Implemented a RAG retrieval pipeline paired with Redis context caching and OpenAI API orchestration to anchor responses in curriculum material.",
      "Built an automated bulk PDF grading workflow using PyMuPDF text extraction and strict JSON-Schema validation for deterministic rubric scoring.",
    ],
    stack: ["Python", "FastAPI", "WebSockets", "RAG", "Redis", "OpenAI API", "PyMuPDF", "JSON-Schema"],
  },
  {
    id: "capstone-rd",
    index: "04",
    nodeLabel: "2026–27 · Capstone",
    shortYear: "2026",
    period: "2025 – 2027",
    role: "Capstone & Hardware R&D",
    organization: "NIT Rourkela Design & Mechatronics",
    location: "Rourkela, India",
    kind: "R&D",
    schematic: "capstone",
    metrics: [
      { label: "FSR Channels", value: 3, suffix: "x FSR" },
      { label: "Target Cultivars", value: 4, suffix: " Crops" },
      { label: "Patent Filings", value: 1, suffix: " Filed" },
    ],
    summary:
      "Leading mechanical and embedded R&D across the Stem-Cutting Robotic Harvesting Arm capstone and the HeelMate smart modular insole (Patent Filed).",
    highlights: [
      "Modeled kinematic workspace reachability and stem-shearing end-effector geometry for apples, oranges, peaches, and tomatoes.",
      "Engineered HeelMate hardware + Arduino firmware with 3x FSR load mapping and real-time haptic vibration gait correction.",
    ],
    stack: ["Kinematic CAD", "Arduino", "3x FSR Matrix", "Haptic Actuators", "Mechanism Design"],
  },
];

export interface ProjectEntry {
  id: string;
  index: string;
  title: string;
  domain: string;
  summary: string;
  architecture: string;
  specs: string[];
  stack: string[];
  githubUrl: string;
  rotation: number;
  workbenchPos: { left: string; top: string };
}

export const PROJECT_ENTRIES: ProjectEntry[] = [
  {
    id: "hls-video-streaming",
    index: "01",
    title: "HLS Video Streaming Platform",
    domain: "Media Infrastructure",
    summary:
      "Adaptive bitrate video ingestion and HLS segment delivery platform backed by asynchronous FFmpeg transcoding workers.",
    architecture:
      "Next.js client communicates with a Node/Express API orchestrating FFmpeg multi-resolution HLS packaging, Redis job queues, and Prisma-managed Supabase PostgreSQL metadata.",
    specs: [
      "Multi-rendition HLS (.m3u8 + .ts) transcoding via FFmpeg",
      "Redis queue coordination for non-blocking upload processing",
      "Relational stream catalog & playback state in Supabase",
    ],
    stack: ["Next.js", "Node/Express", "Prisma", "Supabase", "Redis", "FFmpeg"],
    githubUrl: "https://github.com/Subham044556",
    rotation: -1.6,
    workbenchPos: { left: "3%", top: "6%" },
  },
  {
    id: "skillx",
    index: "02",
    title: "Skill Swap (SkillX)",
    domain: "Full-Stack Platform",
    summary:
      "Peer-to-peer skill exchange platform matching learners and mentors through structured barter requests and availability slots.",
    architecture:
      "Built on Next.js App Router with NextAuth session authentication and normalized Prisma schemas over PostgreSQL for swap proposals and scheduling.",
    specs: [
      "Credential & OAuth session management via NextAuth",
      "Transactional swap-state transitions in Prisma + PostgreSQL",
      "Bidirectional skill-tag matching and request workflows",
    ],
    stack: ["Next.js", "NextAuth", "Prisma", "PostgreSQL"],
    githubUrl: "https://github.com/Subham044556",
    rotation: 1.4,
    workbenchPos: { left: "35%", top: "4%" },
  },
  {
    id: "smart-sentry",
    index: "03",
    title: "Smart Sentry",
    domain: "Industrial ML",
    summary:
      "Real-time industrial asset anomaly detection pipeline calibrated across startup, steady-state, and shutdown operating regimes.",
    architecture:
      "Evaluates multivariate turbofan sensor streams from the NASA CMAPSS benchmark and surfaces RUL degradation and anomaly scores in Grafana.",
    specs: [
      "Phase-conditioned anomaly scoring across 3 operating states",
      "Multivariate sensor residual analysis on NASA CMAPSS",
      "Live Grafana alerting & time-series visualization",
    ],
    stack: ["Python", "ML", "Grafana"],
    githubUrl: "https://github.com/Subham044556",
    rotation: -1.1,
    workbenchPos: { left: "67%", top: "8%" },
  },
  {
    id: "mystery-message",
    index: "04",
    title: "Mystery Message",
    domain: "Type-Safe Web App",
    summary:
      "Anonymous messaging platform with schema-enforced input validation, toggleable inbox acceptance, and clean editorial UI.",
    architecture:
      "Full-stack Next.js and TypeScript application backed by MongoDB persistence and end-to-end Zod payload validation.",
    specs: [
      "Strict runtime request/response validation with Zod",
      "Document storage and inbox state toggles in MongoDB",
      "Type-safe API routes in Next.js + TypeScript",
    ],
    stack: ["Next.js", "TypeScript", "MongoDB", "Zod"],
    githubUrl: "https://github.com/Subham044556",
    rotation: 1.8,
    workbenchPos: { left: "6%", top: "51%" },
  },
  {
    id: "hand-muscle-fatigue-monitor",
    index: "05",
    title: "Hand Muscle Fatigue Monitor",
    domain: "Biomedical Prototype",
    summary:
      "Ergonomic assessment prototype synchronizing forearm surface EMG muscle activation with finger flexion kinematics.",
    architecture:
      "Arduino Uno samples an sEMG analog envelope alongside a 4x flex-sensor voltage divider array, writing timestamped telemetry to SD CSV logs.",
    specs: [
      "Synchronized sEMG + 4-channel flex sensor acquisition",
      "Continuous SD-card CSV logging for post-session fatigue curves",
      "Wearable ergonomic strap layout for tool-grip evaluation",
    ],
    stack: ["Arduino Uno", "sEMG", "4x Flex Sensors", "SD CSV"],
    githubUrl: "https://github.com/Subham044556",
    rotation: -1.8,
    workbenchPos: { left: "37%", top: "49%" },
  },
  {
    id: "twisted-lasercut-lampshade",
    index: "06",
    title: "Twisted Lasercut Wooden Lampshade",
    domain: "Digital Fabrication",
    summary:
      "16-piece interlocking 2D vector laser-cut fabrication translating helical slat geometry into tool-free slotted timber joinery.",
    architecture:
      "Parametrically generated 16 radial rib profiles with kerf-compensated slot tolerances exported as precision 2D vector cut paths.",
    specs: [
      "16-piece interlocking slotted wooden assembly",
      "Kerf-calibrated 2D vector profiles for zero-fastener fit",
      "Controlled warm radial light diffusion geometry",
    ],
    stack: ["2D Vector", "Laser Cutting"],
    githubUrl: "https://github.com/Subham044556",
    rotation: 1.2,
    workbenchPos: { left: "66%", top: "52%" },
  },
];
