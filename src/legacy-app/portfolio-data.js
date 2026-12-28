// portfolio-data.js - content layer for Seydi's portfolio (December 2026).

const ME = {
  name: "Seydi Cheikh Wade",
  short: "Cheikh",
  role: "Software Engineering (Co-op) · Carleton · Graduating May 2028",
  headline: "I want to work on problems whose results matter beyond the team that builds them.",
  blurb:
    "So far: national crime statistics, customs risk prediction in Senegal, and a crisis center's website in Alabama. Next: flood risk to Canadian railways at the National Research Council.",
  facts: ["Software Engineering at Carleton", "Graduating May 2028", "GPA 3.6", "Open to Summer 2027 co-ops"],
  location: "Ottawa, ON",
  email: "seydicheikhwade@gmail.com",
  universityEmail: "seydiwade@cmail.carleton.ca",
  phone: "+1 (514) 431-3541",
  site: "seydiwade.wiki",
  github: "https://github.com/cheikhwade07",
  linkedin: "https://www.linkedin.com/in/seydi-c",
  resumeUrl: "SeydiCheikhWade_resume.pdf",
  resumePreview: "Resume-2026-12-27.webp",
  statusLines: [
    { text: "AI/ML Research (Co-op, Jan 2027)", org: "NRC" },
    { text: "Statistical Developer (Co-op)", org: "Statistics Canada" },
    { text: "Junior Data Scientist (Co-op)", org: "Jasmine Conseil" },
    { text: "Software Engineer (Volunteer)", org: "Develop for Good" },
    { text: "3x Hackathon Winner", org: null },
  ],
};

const FEATURED_PROJECTS = [
  {
    id: "chizu",
    name: "ChizuCode",
    tagline: "Ask questions about an unfamiliar GitHub repo and get answers with sources.",
    description:
      "Won MLH Best Use of Gemini API at ConHacks 2026. ChizuCode turns a repository into an interactive map and answers questions while citing the source files. It splits the code into chunks, summarizes and embeds them, and clusters the files into domains. Each question searches Gemini summary embeddings and Voyage AI code embeddings in pgvector, then merges the results with reciprocal rank fusion.",
    stack: ["Next.js", "FastAPI", "PostgreSQL", "pgvector", "Gemini API", "Voyage AI"],
    award: "MLH · Best Use of Gemini API",
    hackathon: "ConHacks 2026",
    role: "Team of 4",
    image: "ChizuCode.webp",
    liveUrl: "https://chizu-code.vercel.app/",
    repoUrl: "https://github.com/cheikhwade07/ChizuCode",
    devpostUrl: "https://devpost.com/software/chizucode",
  },
  {
    id: "fallback",
    name: "Fallback",
    tagline: "A fall detector that raises the alarm on the device, with no network needed.",
    description:
      "Detects when a worker is down using YOLOv8 pose estimation on a QNX/Raspberry Pi 5 node, then sends responders a map, a route and a short AI briefing. The first rule, based on bounding boxes, caught zero real falls, so it was replaced with thresholds from self-labelled frames. Kneeling could still look like a fall for up to 3.4 seconds, so the alarm waits 5 seconds before confirming.",
    stack: ["Python", "YOLOv8", "QNX", "FastAPI", "SSE", "Next.js", "Gemini"],
    label: "Edge computer vision",
    hackathon: "cuHacking 7 · 2026",
    role: "Team of 3",
    flowLabel: "How Fallback confirms a fall",
    flow: [
      { title: "Watch", text: "Pose estimation tracks 17 body points on the device" },
      { title: "Down", text: "Body position crosses the measured thresholds" },
      { title: "Confirm", text: "Still down after 5 seconds" },
      { title: "Alarm", text: "Fires on the device and stays on until a person clears it" },
      { title: "Respond", text: "Dashboard shows the location, route and briefing" },
    ],
    repoUrl: "https://github.com/cheikhwade07/Fallback",
    devpostUrl: "https://devpost.com/software/fallback-yoefrm",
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
    image: "Soki.webp",
    liveUrl: "https://soki-eight.vercel.app/",
    repoUrl: "https://github.com/cheikhwade07/Soki",
    devpostUrl: "https://devpost.com/software/soki-kq2gc8",
  },
];

const EXPERIENCE = [
  {
    id: "nrc",
    role: "AI/ML Research (Co-op)",
    org: "National Research Council Canada",
    context: "Federal Government",
    period: "Jan – Apr 2027",
    where: "Ottawa, ON",
    badge: "Starting January 2027",
    current: false,
    description:
      "Joining NRC's Railwater project, which applies AI and machine learning to predict flood-related risks to Canadian railway infrastructure. The work covers developing and evaluating models of extreme river flows from precipitation, snow, temperature and streamflow data.",
    bullets: [
      "Joining NRC's Railwater project, applying AI and machine learning to predict flood-related risks to Canadian railway infrastructure.",
    ],
    stack: ["Machine Learning", "Hydrometric Data", "Satellite Imagery"],
    repoUrl: null,
  },
  {
    id: "statcan",
    role: "Statistical Developer (Co-op)",
    org: "Statistics Canada",
    logo: "StatCan.png",
    context: "Federal Government",
    period: "May – Dec 2026",
    where: "Ottawa, ON",
    current: false,
    description:
      "I take over data programs I've never seen, work out what they do, and rebuild them in R so that every output can be checked. 100+ programs so far, supporting Canada's justice statistics, including one script that replaces 14 in a crime survey covering 190+ police services.",
    steps: [
      { title: "Understand", text: "Read the original code and separate the business rules from the technical details." },
      { title: "Plan", text: "Write down how each rule will carry over, and have the plan reviewed before writing code." },
      { title: "Build", text: "Write the pipeline in R, with guards that stop it on wrong column types or duplicate join keys." },
      { title: "Verify", text: "Confirm both programs read the same data, then compare files, rows, columns, keys and values." },
      { title: "Document", text: "Record the logic, the evidence and the known risks for the next person." },
    ],
    highlights: [
      {
        title: "Evaluating an AI system",
        text: "Used the same approach to test an AI workflow system that converts statistical code to R. The most serious problems were silent logic errors that only showed up when I compared outputs. I wrote the findings report and presented it to the project leads and the system's team.",
      },
      {
        title: "Leading the move to GitLab",
        text: "Code was spread across local and shared folders, so it was hard to tell which copy was current. I proposed GitLab, won Centre-level approval and led the rollout. I ran training sessions, wrote a setup guide, and made a video series that takes colleagues from first setup to resolving merge conflicts, so teams across the division can get started on their own.",
      },
    ],
    bullets: [
      "Built 100+ R programs supporting Canada's justice statistics, using a five-stage method I developed: understand, plan, build, verify, document.",
      "Evaluated an AI workflow system that converts statistical code to R, exposing silent logic errors by comparing outputs.",
      "Proposed GitLab for the division's code, won Centre-level approval and led the rollout with training sessions, a setup guide and a video series.",
    ],
    stack: ["R", "SAS", "tidyverse", "SQL", "GitLab", "Data Validation"],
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
      "Built a prototype that predicts the inspection lane (green, orange or red) for import declarations to Senegalese Customs, which collects nearly 40% of national budget revenue. Compared seven classifiers, with and without PCA, on about 10,000 declarations. Selected a neural network with PCA: macro F1 of 0.86, against 0.29 for always predicting the most common lane, and ROC-AUC of 0.99. Deployed it as a FastAPI service on a DigitalOcean VM behind a MuleSoft proxy.",
    bullets: [
      "Built a prototype that predicts the inspection lane for import declarations to Senegalese Customs, which collects nearly 40% of national budget revenue.",
      "Compared seven classifiers, with and without PCA, on about 10,000 declarations; selected a neural network with PCA at macro F1 0.86 (0.29 for the majority-class baseline) and ROC-AUC 0.99.",
      "Deployed it as a FastAPI service on a DigitalOcean VM behind a MuleSoft proxy.",
    ],
    stack: ["Python", "scikit-learn", "FastAPI", "Pydantic", "DigitalOcean", "MuleSoft"],
    flowLabel: "How the customs prediction service works",
    flow: [
      { title: "GAINDE", text: "Customs system sends an import declaration" },
      { title: "MuleSoft proxy", text: "Controls access and monitors calls" },
      { title: "FastAPI", text: "Validates the declaration on a DigitalOcean VM" },
      { title: "Neural network + PCA", text: "Scores the declaration" },
      { title: "Result", text: "Green, orange or red lane" },
    ],
    repoUrl: null,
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
  { group: "Developer Tools", items: ["Git", "GitHub", "GitLab", "Bitbucket", "Docker", "Linux CLI", "bash", "Jira", "Confluence"] },
  { group: "Cloud & Infrastructure", items: ["DigitalOcean", "MuleSoft Anypoint"] },
  {
    group: "Certification",
    items: ["Retrieval Augmented Generation · DeepLearning.AI ↗"],
    url: "https://www.deeplearning.ai/certificates/5aaff040-0158-4e45-9761-0136a8d8180a",
  },
];

let CONTRIB = Array.from({ length: 52 }, () => Array.from({ length: 7 }, () => 0));

const OTHER_PROJECTS = [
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
