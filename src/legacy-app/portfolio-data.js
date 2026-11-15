// portfolio-data.js - content layer for Seydi's portfolio (November 2026).

const ME = {
  name: "Seydi Cheikh Wade",
  short: "Cheikh",
  role: "Software Engineering (Co-op) · Carleton · Graduating May 2028",
  blurb:
    "I build reliable data and AI systems, from statistical production for Canada's nationwide Uniform Crime Reporting Survey to an ML system supporting Senegalese Customs and award-winning RAG tools.",
  location: "Ottawa, ON",
  email: "seydicheikhwade@gmail.com",
  universityEmail: "seydiwade@cmail.carleton.ca",
  phone: "+1 (514) 431-3541",
  site: "seydiwade.wiki",
  github: "https://github.com/cheikhwade07",
  linkedin: "https://www.linkedin.com/in/seydi-c",
  resumeUrl: "SeydiCheikhWade_resume.pdf",
  resumePreview: "Resume-2026-11.jpg",
  statusLines: [
    { text: "Statistical Developer (Co-op)", org: "Statistics Canada" },
    { text: "Junior Data Scientist (Co-op)", org: "Jasmine Conseil" },
    { text: "Software Engineer (Volunteer)", org: "Develop for Good" },
    { text: "3x Hackathon Winner", org: null },
    { text: "B.Eng. Software Engineering (Co-op)", org: "Carleton University" },
  ],
};

const FEATURED_PROJECTS = [
  {
    id: "chizu",
    name: "ChizuCode",
    tagline: "Source-grounded RAG for understanding unfamiliar GitHub repositories.",
    description:
      "Won MLH Best Use of Gemini API at ConHacks 2026 with a two-phase LLM pipeline that chunks repositories, generates Gemini summaries and Voyage AI embeddings, and clusters code into domains. Hybrid RAG retrieval combines semantic and code embeddings in pgvector, merges them with reciprocal rank fusion, and rejects irrelevant matches before answering with sources.",
    stack: ["Next.js", "FastAPI", "PostgreSQL", "pgvector", "Gemini API", "Voyage AI"],
    award: "MLH · Best Use of Gemini API",
    hackathon: "ConHacks 2026",
    role: "Team of 4",
    image: "ChizuCode.png",
    liveUrl: "https://chizu-code.vercel.app/",
    repoUrl: "https://github.com/cheikhwade07/ChizuCode",
    devpostUrl: "https://devpost.com/software/chizucode",
  },
  {
    id: "soki",
    name: "Soki",
    tagline: "A Gemini-powered study platform with adaptive review scheduling.",
    description:
      "Won 1st place in AI Automation and runner-up in Best Language Cognition at Carleton MindHack. Built a full-stack AI study platform with PDF parsing, Gemini-generated flashcards, and FSRS scheduling.",
    stack: ["Next.js", "FastAPI", "Gemini API", "FSRS"],
    award: "1st Place · AI Automation",
    hackathon: "Carleton MindHack 2026",
    role: "Team of 3",
    image: "Soki.png",
    liveUrl: "https://soki-eight.vercel.app/",
    repoUrl: "https://github.com/cheikhwade07/Soki",
    devpostUrl: "https://devpost.com/software/soki-kq2gc8",
  },
];

const EXPERIENCE = [
  {
    id: "statcan",
    role: "Statistical Developer (Co-op)",
    org: "Statistics Canada",
    logo: "StatCan.png",
    context: "Federal Government",
    period: "May 2026 – Present",
    where: "Ottawa, ON",
    current: true,
    description:
      "Built and validated 50+ analytical programs in R using a self-developed five-stage method, supporting Statistics Canada's nationwide Uniform Crime Reporting Survey. Built automated output-conformance validation that compares files, rows, columns, keys, and values against reference outputs, with guards that stop execution on column-type or join-key failures. Proposed a GitLab-based code-management strategy that secured Centre-level approval and now support its implementation across the division.",
    bullets: [
      "Built and validated 50+ analytical programs in R using a self-developed five-stage method, supporting Statistics Canada's nationwide Uniform Crime Reporting Survey.",
      "Built automated output-conformance validation comparing files, rows, columns, keys, and values against reference outputs, with guards that stop execution on column-type or join-key failures.",
      "Proposed and presented a GitLab-based code-management strategy to the Unit Head, replacing fragmented local and shared-folder workflows; secured Centre-level approval and now support implementation across the division.",
    ],
    stack: ["R", "Data Validation", "GitLab", "Version Control"],
    repoUrl: null,
  },
  {
    id: "jasmine",
    role: "Junior Data Scientist (Co-op)",
    org: "Jasmine Conseil",
    logo: "JasmineConseil.png",
    context: "Government Contractor",
    period: "Jun – Sep 2025",
    where: "Laval, QC",
    current: false,
    description:
      "Built an ML prediction system for Senegalese Customs to automate control circuit assignment across 10,000+ import declarations tied to 40% of national budget operations. Benchmarked 5+ classifiers, selected MLPClassifier+PCA at ROC-AUC 0.99 and F1-score 0.86, and deployed the model through FastAPI on a DigitalOcean Linux VM behind a MuleSoft Anypoint proxy.",
    bullets: [
      "Built an ML prediction system for Senegalese Customs to automate control circuit assignment across 10,000+ import declarations tied to 40% of national budget operations.",
      "Benchmarked 5+ classifiers; selected MLPClassifier+PCA at ROC-AUC 0.99 and F1-score 0.86 on imbalanced data, then serialized it with Joblib.",
      "Deployed the model as a FastAPI REST API on a DigitalOcean Linux VM with Pydantic validation, Swagger docs, firewalld rules, and a MuleSoft Anypoint proxy.",
    ],
    stack: ["Python", "scikit-learn", "FastAPI", "Pydantic", "DigitalOcean", "MuleSoft"],
    hasDiagram: true,
    diagramLabels: {
      source: "Système GAINDE",
      sourceData: "Déclaration de\nmarchandise\n(format JSON)",
      proxy: "Anypoint\n(Proxy API)",
      receivedData: "Déclaration de\nmarchandise\n(format JSON)",
      api: "API\n(VM DigitalOcean)",
      model: "Modèle de\nmachine learning",
      output: "Prédiction de risque\n(format JSON)",
    },
    repoUrl: "https://github.com/cheikhwade07/customs-risk-api-dashboard",
  },
];

const VOLUNTEERING = [
  {
    id: "dfg",
    role: "Software Engineer (Volunteer)",
    org: "Develop for Good",
    client: "Crisis Center, Inc.",
    period: "May – Aug 2026",
    where: "Remote",
    current: false,
    description:
      "Rebuilt the public website for Crisis Center, Inc. as part of a volunteer team serving 30,000+ people annually across Central Alabama, creating clearer crisis-resource pathways with 14 reusable templates, 6 filters, and Quick Exit safety controls.",
    bullets: [
      "Rebuilt the public website for Crisis Center, Inc. as part of a volunteer team serving 30,000+ people annually across Central Alabama, with 14 reusable templates, 6 filters, and Quick Exit safety controls.",
    ],
    image: "CrisisCenterRebuild.webp",
    siteUrl: "https://www.crisiscenterbham.org/",
    orgUrl: "https://www.developforgood.org/",
  },
];

const SKILLS = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL", "R", "Java", "C", "C++"] },
  { group: "LLM & RAG", items: ["Gemini API", "RAG", "Hybrid Retrieval", "pgvector", "Embeddings", "Reciprocal Rank Fusion", "Voyage AI"] },
  { group: "ML / Data Science", items: ["PyTorch", "Deep Learning", "YOLOv8", "Computer Vision", "scikit-learn", "pandas", "NumPy", "PCA", "Feature Engineering", "ROC-AUC / F1"] },
  { group: "Application Stack", items: ["FastAPI", "REST APIs", "SSE", "Pydantic", "Joblib", "React", "Next.js", "NextAuth", "JDBC", "PostgreSQL"] },
  { group: "Developer Tools", items: ["Git", "GitHub", "Bitbucket", "Docker", "Linux CLI", "bash", "Jira", "Confluence"] },
  { group: "Cloud & Infrastructure", items: ["DigitalOcean", "MuleSoft Anypoint"] },
];

let CONTRIB = Array.from({ length: 52 }, () => Array.from({ length: 7 }, () => 0));

const OTHER_PROJECTS = [
  {
    id: "fallback",
    name: "Fallback",
    tagline: "Edge man-down detector using YOLOv8 pose estimation on QNX/Raspberry Pi 5, so alarms need no network, with a FastAPI/SSE cloud layer sending A* routes and grounded Gemini briefings to a Next.js dashboard.",
    stack: ["Python", "YOLOv8", "QNX", "FastAPI", "Next.js", "SSE", "Gemini"],
    repoUrl: "https://github.com/cheikhwade07/Fallback",
  },
  {
    id: "northflow",
    name: "NorthFlow",
    tagline: "1st place, CGI Challenge at Hack the Hill III (team of 4): a fetch-and-cache translation layer that unifies fragmented utility data without a legacy rebuild, projecting positive ROI within 12 months.",
    stack: ["Python", "React", "PostgreSQL"],
    repoUrl: "https://devpost.com/software/northflow",
  },
];

async function fetchGitHubContributions(username = "cheikhwade07") {
  try {
    const response = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${username}?y=last`
    );
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const contributions = data.contributions || [];
    const grid = [];
    let week = [];
    for (const day of contributions) {
      week.push(day.level);
      if (week.length === 7) {
        grid.push(week);
        week = [];
      }
    }
    if (week.length > 0) {
      while (week.length < 7) week.push(0);
      grid.push(week);
    }
    while (grid.length < 52) grid.unshift(Array(7).fill(0));
    if (grid.length > 52) grid.splice(0, grid.length - 52);

    CONTRIB = grid;
    window.CONTRIB = grid;
    window._contribTotal = contributions.reduce((sum, day) => sum + day.count, 0);
    window._contribRange = {
      start: contributions[0]?.date || null,
      end: contributions[contributions.length - 1]?.date || null,
    };
    window._contribLoaded = true;
    window.dispatchEvent(new CustomEvent("contrib-loaded"));
  } catch (err) {
    console.warn("GitHub contributions fetch failed:", err);
    window._contribLoaded = true;
    window.dispatchEvent(new CustomEvent("contrib-loaded"));
  }
}

// Legacy aliases keep terminal/editorial switchable without making them part of
// the active redesign surface.
const PROJECTS = FEATURED_PROJECTS.map((project) => ({
  id: project.id,
  name: project.name,
  tagline: project.tagline,
  long: project.description,
  stack: project.stack,
  tags: [project.hackathon, project.award].filter(Boolean),
  role: `${project.role} · ${project.hackathon}`,
  year: project.hackathon.match(/\d{4}/)?.[0] || "2026",
  repo: project.repoUrl,
  liveUrl: project.liveUrl,
  award: project.award,
}));

const EDUCATION = [
  {
    school: "Carleton University",
    degree: "B.Eng. Software Engineering (Co-op)",
    gpa: "3.6 / 4.0",
    period: "Graduating May 2028",
    where: "Ottawa, ON",
    status: "Reliability Status",
    coursework: [
      "Database Systems",
      "Algorithms & Data Structures",
      "Operating Systems",
      "OO Software Development",
      "Real-Time Concurrent Systems",
      "Requirements Engineering",
      "Computer Architecture",
    ],
  },
];

Object.assign(window, {
  ME,
  FEATURED_PROJECTS,
  EXPERIENCE,
  VOLUNTEERING,
  SKILLS,
  OTHER_PROJECTS,
  CONTRIB,
  fetchGitHubContributions,
  PROJECTS,
  EDUCATION,
});
