export const resume = "/files/Atharv_Kharmate_Resume.pdf";
export const email = "awishkar193@gmail.com";

export const socials = [
  { label: "GitHub", href: "https://github.com/Atharv1903" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/atharv-kharmate-0b048922a/" },
  { label: "Instagram", href: "https://www.instagram.com/atharv_1903/" },
];

export const nav = ["Projects", "Experience", "Skills", "About", "Contact"];

export const focus = ["AI & LLM apps", "Data pipelines", "Real-time ML", "Full-stack apps"];

export const featured = [
  {
    visual: "fiber",
    title: "IDAS fiber sensing pipeline",
    when: "Sep 2025 – ongoing",
    text: "High-throughput ML ingestion and inference for real-time optical fiber sensor data, running on NVIDIA Jetson.",
    points: [
      "Acquisition and processing driven by config that can change at runtime",
      "History mode replays past recordings",
      "Robust service lifecycle management",
    ],
    stack: "Python, C++, NVIDIA Jetson",
  },
  {
    visual: "matrix",
    title: "Risk & Control Matrix generator",
    when: "May 2025 – Dec 2025",
    text: "Reads SOPs and regulatory PDFs and drafts the Risk & Control Matrix, cutting manual preparation by up to 70–80%.",
    points: [
      "Separate modes for SOPs and regulatory documents",
      "AI-assisted controls are clearly marked",
      "Citations highlight the source, so audits can trace every row",
    ],
    stack: "Python, LangChain, Azure OpenAI, React",
  },
  {
    visual: "impact",
    title: "Regulatory impact analyzer",
    when: "Aug 2024 – Dec 2024",
    text: "When a regulation changes, it finds the business processes affected and ranks how hard each one is hit.",
    points: [
      "Vector similarity maps regulations to SOP processes",
      "High, medium and low impact classification",
      "Auditor-friendly reports with Excel export",
    ],
    stack: "Python, vector embeddings, LLMs",
  },
];

export const more = [
  { title: "EduTrack", text: "School management platform", image: "movie-magnet", live: "https://edutrack-awi.vercel.app/", code: "https://github.com/Atharv1903/EduTrack" },
  { title: "CareConnect", text: "Appointment booking web app", image: "portfolio-website", live: "https://careconnect-client.vercel.app/", code: "https://github.com/Atharv1903/CareConnect" },
  { title: "Estate Genius", text: "Predictive real estate insights", image: "weather-app", code: "https://github.com/Atharv1903/Estate-Genius" },
  { title: "Hotel Adiraj", text: "Hotel management system", image: "landing-page", code: "https://github.com/Atharv1903/Hotel-Adiraj" },
  { title: "Puppy Culture", text: "Pet store e-commerce site", image: "snake-game", live: "https://shoppuppyculture.com/", code: "https://github.com/Atharv1903/Puppy_Culture" },
];

export const jobs = [
  {
    role: "Associate AI & Data Engineer",
    org: "Dataeaze Systems",
    when: "Oct 2025 – present",
    points: [
      "Develop AI-driven document intelligence for regulatory compliance and audit automation.",
      "Built the end-to-end Risk & Control Matrix pipeline using LLMs and semantic search.",
      "Implemented regulatory impact analysis with embeddings and similarity scoring.",
      "Build Python, LangChain and Azure OpenAI backends with explainable, auditor-ready outputs.",
    ],
  },
  {
    role: "Data Engineer",
    org: "Dataeaze Systems",
    when: "May 2025 – Oct 2025",
    points: [
      "Worked on ingestion and processing pipelines for structured and unstructured enterprise data.",
      "Implemented validation, transformation and storage workflows that feed downstream AI models.",
    ],
  },
  {
    role: "Front End Developer Intern",
    org: "Kirabiz Technologies",
    when: "Oct 2023 – Dec 2023",
    points: ["Developed and maintained the React frontend of the Puppy Culture store, with a focus on speed and mobile."],
  },
];

export const skills = [
  ["GenAI & ML", ["LangChain", "LangGraph", "Azure OpenAI", "LLMs", "RAG", "Embeddings", "Prompting"]],
  ["Languages", ["Python", "C++", "Java", "SQL", "JavaScript"]],
  ["Backend", ["FastAPI", "Data pipelines", "Document processing"]],
  ["Databases", ["MySQL", "MongoDB", "VectorDB", "Firebase"]],
  ["Web", ["React", "Node.js", "Express", "HTML", "CSS"]],
  ["Tools", ["NVIDIA Jetson", "Git", "GitHub", "Postman", "VMs", "Claude Code"]],
];

export const certs = [
  { name: "Azure AI Apps and Agents Developer Associate", by: "Microsoft Certified", when: "Nov 2026 – Nov 2027", href: "https://learn.microsoft.com/api/credentials/share/en-gb/AtharvKharmate-3804/6DE266F6B04342B1?sharingId=A1E3F99B1476F1C5" },
  { name: "Certified Data Engineer Associate", by: "Databricks", when: "Jun 2026 – Jun 2028", href: "https://credentials.databricks.com/f8417b1a-a5ab-4eb4-bd3f-5bf62190ef7b#acc.uKgIyNjz" },
];

export const wins = [
  { name: "Customer Hero", text: "Appreciation from Aditya Birla Capital Ltd., 2025" },
  { name: "Hackathon winner", text: "PICT Coday Hackathon by NICE, for optimizing highway EV charging stations in Java" },
];
