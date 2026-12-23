// All the text on the site lives here. Edit this file to update the portfolio.

const GITHUB = "https://github.com/Bhargav200456";

export const profile = {
  name: "Bhargav KN",
  role: "MCA student · AI & Machine Learning",
  location: "Bengaluru, India",
  email: "bhargavkn13@gmail.com",
  github: GITHUB,
  linkedin: "https://www.linkedin.com/in/bhargav-kn-696b7b258/",
  summary:
    "I build data pipelines, NLP clustering systems, knowledge graphs and financial document analysis tools with Python, PostgreSQL, Neo4j, FastAPI and LangGraph.",
  goal: "Seeking a Data Science Engineer role to build reliable, scalable data and AI solutions.",
};

export const education = [
  {
    school: "Jain (Deemed-to-be University)",
    degree: "Master of Computer Applications, AI & Machine Learning",
    period: "Aug 2025 – May 2027",
    score: "CGPA 8.6",
  },
  {
    school: "GITAM (Deemed-to-be University)",
    degree: "Bachelor of Computer Applications",
    period: "Oct 2022 – Apr 2025",
    score: "CGPA 8.51",
  },
];

export const experience = [
  {
    role: "Python Developer",
    company: "GITAM (Deemed-to-be University)",
    period: "Feb 2025 – Apr 2025",
    points: [
      "Automated data ingestion with a pipeline that processes structured CSV files and inserts cleaned data into PostgreSQL using psycopg2 and SQLAlchemy.",
      "Implemented UUID-based primary keys with Python's uuid module for collision-resistant records and scalable data management in distributed environments.",
    ],
  },
  {
    role: "Data Science Intern",
    company: "Octal Frames Technologies Pvt. Ltd.",
    period: "May 2024 – Sep 2024",
    points: [
      "Developed a Python script that generates Cypher commands to build Neo4j knowledge graphs, turning structured data into visual networks of entity relationships.",
      "Designed a Python pipeline that extracts resume data into knowledge graphs, identifying key entities, relationships and career patterns for recruitment insights.",
    ],
  },
];

export const categories = ["All", "AI & Data", "Full stack", "Tools & libraries", "Other"];

export const projects = [
  {
    title: "AI Chatbot & Dynamic Dashboard",
    art: "chat",
    category: "AI & Data",
    featured: true,
    status: "In progress",
    summary:
      "An AI chatbot and dynamic dashboard that uses LangGraph to orchestrate workflows and natural-language interactions.",
    points: [
      "Multi-backend architecture with Node.js, Flask and FastAPI, each with its own PostgreSQL database.",
      "MCP server with reusable tools connecting AI applications to backend services.",
      "Llama 3.1 through Ollama behind a shared provider layer; switching to OpenAI is configuration only.",
    ],
    tech: ["LangGraph", "MCP", "Ollama", "FastAPI", "Flask", "Node.js"],
    link: `${GITHUB}/AI-Powered-Chatbot-Dynamic-Dashboard-Platform`,
  },
  {
    title: "target-leak",
    art: "leak",
    category: "Tools & libraries",
    featured: true,
    summary:
      "A Python library and command-line tool that detects target leakage in tabular datasets using five checks.",
    points: [
      "Benchmarked on public datasets: caught 27 of 34 planted and real leaks.",
      "Scanned 1M rows in 7 seconds.",
      "Next: publish to PyPI, support multi-class targets and catch weaker leaks.",
    ],
    tech: ["Python", "Machine Learning", "CLI"],
  },
  {
    title: "Instagram Insight Generation",
    art: "cluster",
    category: "AI & Data",
    featured: true,
    summary:
      "A full-stack web app that collects, processes and analyses Instagram post data.",
    points: [
      "NLP-based clustering groups similar posts by product, topic and content pattern.",
      "AI-generated insights and engagement analysis surface content trends.",
    ],
    tech: ["Python", "NLP", "Clustering", "React"],
    link: `${GITHUB}/instagram_analytics`,
  },
  {
    title: "Knowledge Graph from Resumes",
    art: "graph",
    category: "AI & Data",
    featured: true,
    summary:
      "Turns PDF, DOCX and TXT resumes into a queryable knowledge graph.",
    points: [
      "Cypher generation and Neo4j integration link skills, education and experience.",
      "Pydantic models and multi-threading parse and merge many resumes into one graph.",
    ],
    tech: ["Python", "Neo4j", "Cypher", "Pydantic"],
    link: `${GITHUB}/Knowledge-Graph-creation-`,
  },
  {
    title: "Balance Sheet Insight Generator",
    art: "sheet",
    category: "AI & Data",
    summary:
      "An LLM pipeline that reads company balance sheet PDFs and explains assets, liabilities, equity and cash reserves.",
    points: ["Text chunking processes large financial documents efficiently."],
    tech: ["Python", "LLMs", "PDF processing"],
    link: `${GITHUB}/BALANCE_SHEET`,
  },
  {
    title: "Email Scheduling & Delivery",
    art: "mail",
    category: "Full stack",
    summary:
      "A fault-tolerant email scheduler with background processing and persistent delivery tracking.",
    points: [
      "Redis and BullMQ jobs with configurable concurrency and per-sender rate limiting.",
      "React dashboard to compose, schedule and monitor delivery.",
    ],
    tech: ["React", "Redis", "BullMQ", "Node.js"],
    link: `${GITHUB}/email_scheduler`,
  },
  {
    title: "Jarvis",
    art: "wave",
    category: "AI & Data",
    status: "In progress",
    summary:
      "A JARVIS/FRIDAY-inspired voice assistant with wake-word detection, speech recognition and text-to-speech.",
    points: ["PostgreSQL-backed persistent memory for contextual conversations."],
    tech: ["Python", "Speech recognition", "PostgreSQL"],
    link: `${GITHUB}/jarvis`,
  },
  {
    title: "LangTranslate",
    art: "translate",
    category: "Tools & libraries",
    status: "In progress",
    summary:
      "An open-source Python package for translation across English, Hindi and Kannada.",
    points: [
      "Modular design with PostgreSQL storage for translation history.",
      "PyPI-ready packaging and documentation.",
    ],
    tech: ["Python", "PostgreSQL", "Packaging"],
    link: `${GITHUB}/langtranslate`,
  },
  {
    title: "Voice Translator",
    art: "mic",
    category: "Full stack",
    summary:
      "A voice translation web app for English, Hindi, Kannada and Telugu.",
    points: [
      "React frontend capturing speech with the Web Speech API.",
      "Django REST Framework APIs with Deep Translator, tested in Postman.",
    ],
    tech: ["React", "Django REST", "Web Speech API"],
    link: `${GITHUB}/voice-backend-`,
  },
  {
    title: "Portfolio Website",
    art: "window",
    category: "Full stack",
    summary: "This site: a React portfolio with a draggable skills graph and illustrated project covers.",
    tech: ["React", "CSS", "Vite"],
    link: `${GITHUB}/portfolio_web`,
  },
  {
    title: "Currency Converter App",
    art: "coins",
    category: "Other",
    status: "Dec 2023 – Mar 2024",
    summary: "A semester project that converts amounts between currencies by country.",
    tech: ["Java", "Android"],
  },
];

// Skills shown above the projects for each filter. "All" shows every one of them.
export const skills = {
  "AI & Data": ["LLMs", "RAG", "Prompt Engineering", "Embeddings", "Semantic Search", "NLP", "AI Agents", "LangGraph", "MCP", "Ollama", "PyTorch", "Machine Learning", "Knowledge Graphs", "PostgreSQL", "Neo4j (NoSQL)", "JSON", "Data Pipelines", "ETL", "psycopg2"],
  "Full stack": ["React.js", "HTML", "CSS", "JavaScript", "Node.js", "FastAPI", "Flask", "REST APIs", "PostgreSQL"],
  "Tools & libraries": ["Python", "SQL", "Git", "Docker"],
};

export const awards = [
  {
    title: "LinkedIn Campus Ambassador",
    detail: "LinkedIn",
    year: "2026",
  },
  {
    title: "3rd place, Smart India Hackathon (internal round)",
    detail: "Software Edition, GITAM Bengaluru",
    year: "2024",
    link: "https://drive.google.com/file/d/1pDSOE0ox0-0K7BSOtoRQ0snnhFNL4JHX/view?usp=sharing",
    linkLabel: "Certificate",
  },
];

export const publications = [
  {
    title:
      "A Web-Based Digital Well-Being Prototype for Short-Form Video Consumption Using Progressive Time-Based Access Control",
    detail: "Istoria Journal",
    year: "Jul 2026",
    link: "https://zenodo.org/records/21427443",
    linkLabel: "Read paper",
  },
];
