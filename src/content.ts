import type {
  ArchiveItem,
  Award,
  ConsoleExample,
  Experience,
  Profile,
  Project,
  SkillGroup,
  Stat,
} from "./types";

export const profile: Profile = {
  firstName: "Ahcene Rayan",
  lastName: "Abdoun",
  fullName: "Ahcene Rayan Abdoun",
  role: "AI Engineer at SONATRACH",
  headline: "I build language interfaces to enterprise data.",
  intro:
    "AI engineer at SONATRACH, graduate of ENSIA. I turn plain French and Arabic questions into correct queries, decisions and products that people actually use.",
  statement:
    "I like the unglamorous part of AI: the pipeline between a messy human question and a correct answer from a real system. Cubes, databases, WhatsApp threads, chess engines. Ship it on-premise, measure it honestly, and make it fast enough that nobody notices the model.",
  location: "Algiers, Algeria",
  timeZone: "Africa/Algiers",
  email: "ahcene.abdoun@ensia.edu.dz",
  cvHref: "cv/Abdoun_Rayan_CV.pdf",
  availability: "Open to freelance AI builds",
  socials: [
    { label: "GitHub", href: "https://github.com/AlphAbdoun" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ahcene-rayan-abdoun-b18657263/" },
  ],
};

export const stats: Stat[] = [
  { value: 1, suffix: "st", label: "Place, DataHack 2026 at ESI" },
  { value: 2, suffix: "nd", label: "Place, HAICK 2025 Datathon" },
  { value: 8, label: "Stage NL-to-MDX pipeline shipped on-premise" },
  { value: 5, label: "NER approaches benchmarked on French BI text" },
];

export const consoleExamples: ConsoleExample[] = [
  {
    question: "Quel est le chiffre d'affaires par escale en 2025 ?",
    mdx: `SELECT [Measures].[Chiffre Affaires] ON COLUMNS,
       [Escale].[Escale].MEMBERS ON ROWS
FROM [Ventes]
WHERE ([Temps].[Annee].&[2025])`,
  },
  {
    question: "Compare les passagers entre Alger et Oran ce trimestre",
    mdx: `SELECT [Measures].[Passagers] ON COLUMNS,
       { [Escale].[Ville].&[Alger],
         [Escale].[Ville].&[Oran] } ON ROWS
FROM [Trafic]
WHERE ([Temps].[Trimestre].&[2026-T4])`,
  },
  {
    question: "Top 5 des lignes par taux de remplissage en juillet",
    mdx: `SELECT [Measures].[Taux Remplissage] ON COLUMNS,
       TOPCOUNT([Ligne].[Ligne].MEMBERS, 5,
                [Measures].[Taux Remplissage]) ON ROWS
FROM [Exploitation]
WHERE ([Temps].[Mois].&[2026-07])`,
  },
];

export const pipelineSteps: string[] = [
  "Reformulate",
  "Intent",
  "Entities",
  "Lexicon",
  "Measures",
  "Roles",
  "Dimensions",
  "MDX",
];

export const projects: Project[] = [
  {
    slug: "cube-assistant",
    title: "Cube Assistant",
    tagline: "Ask an OLAP cube a question in French. Get a correct MDX query back.",
    year: "2025 – 2026",
    role: "Lead engineer, final year project",
    domain: "Enterprise AI · Air Algérie",
    status: "In production",
    stack: ["PyTorch", "Hugging Face", "XLM-RoBERTa", "LLMs", "FastAPI", "React", "SSAS", "MDX", "Docker", "Nginx"],
    visual: "pipeline",
    problem:
      "Air Algérie's analysts keep their numbers in SSAS multidimensional cubes. Getting an answer meant writing MDX or waiting for someone who could. Non-technical staff needed to ask in plain French and trust what came back.",
    approach: [
      "An eight-stage hybrid pipeline instead of one end-to-end prompt: LLM reformulation and intent classification, a fine-tuned XLM-RoBERTa for named entities, lexicon enhancement, embedding-based measure linking, LLM semantic role assignment, dimension linking with disambiguation, then template-based MDX generation.",
      "Templates own the syntax, models own the understanding, so a generated query is valid by construction.",
      "Benchmarked five NER approaches on a custom French BI dataset: CRF, BiLSTM-CRF, CamemBERT, XLM-RoBERTa and Gemma few-shot. XLM-RoBERTa gave the best F1.",
      "Full stack delivered: FastAPI backend, React front end, model training and serving, fully on-premise behind Docker and Nginx.",
    ],
    outcome: [
      "Deployed on-premise at Air Algérie; non-technical users query cubes in natural language.",
      "Defended June 2026 at ENSIA, viva grade Very Good.",
      "Shipped with a business study for adoption: SWOT, Lean Canvas, financial projections and FMEA risk analysis.",
    ],
    metrics: [
      { value: "8", label: "pipeline stages" },
      { value: "5", label: "NER models benchmarked" },
      { value: "1", label: "on-premise deployment" },
    ],
    links: [],
  },
  {
    slug: "tamam",
    title: "Tamam",
    tagline: "A Darija-first WhatsApp agent that confirms cash-on-delivery orders in minutes, day and night.",
    year: "2026",
    role: "Founder and engineer",
    domain: "Conversational AI · E-commerce",
    status: "In development",
    stack: ["Python", "FastAPI", "WhatsApp Cloud API", "Gemini", "SQLite", "Pytest"],
    visual: "chat",
    problem:
      "Algerian online shops lose money on refused cash-on-delivery parcels, and confirmation by phone is slow, costly and stops at night. Customers answer in Darija, French, Arabic script and Arabizi, often in the same message.",
    approach: [
      "An explicit state machine owns the conversation: confirm, check delivery, edit, ask a reason, hand off to a human. Buttons first, language model only for free text, and it never writes a price.",
      "A rule-plus-LLM parser tuned for Darija and Arabizi, with low-confidence, angry or repeated unclear replies routed to the shop's own confirmer.",
      "Three evaluation sets of real-style customer replies, including two held-out sets written after the parser was built, scored before any fix.",
      "Delivery notes kept for the courier, item changes routed to a human, 58 wilayas resolved from free text, idempotent order intake from Google Sheets or CSV.",
    ],
    outcome: [
      "Release gate: zero wrong confirmations and zero wrong cancellations on every evaluation set.",
      "Running end to end against the WhatsApp Cloud API test number, with a stats endpoint for confirmation rate and time to confirm.",
    ],
    metrics: [
      { value: "3", label: "evaluation sets" },
      { value: "0", label: "wrong confirmations" },
      { value: "94", label: "automated tests" },
    ],
    links: [],
  },
  {
    slug: "dhakirat-el-djazair",
    title: "Dhakirat El Djazair",
    tagline: "A small language model with retrieval that answers questions on Algerian history, plus a quiz mode.",
    year: "2024 – 2025",
    role: "NLP engineer",
    domain: "NLP · Retrieval-augmented generation",
    status: "Academic",
    stack: ["Python", "Transformers", "RAG", "Embeddings"],
    visual: "retrieval",
    problem:
      "General models are vague and often wrong on Algerian history. Students need answers grounded in sources they can check.",
    approach: [
      "Trained a lightweight LLM with retrieval-augmented generation over a curated history corpus.",
      "Added gamified quizzes generated from the same sources.",
    ],
    outcome: ["Grounded answers with a playful learning mode."],
    metrics: [],
    links: [],
  },
  {
    slug: "spy-agents",
    title: "LLM-Assisted Game AI",
    tagline: "Two reinforcement learning agents play a spy game, with a local LLM reasoning in natural language.",
    year: "2025",
    role: "ML engineer",
    domain: "Reinforcement learning · LLMs",
    status: "Academic",
    stack: ["Python", "PyTorch", "DQN", "TinyLlama"],
    visual: "agents",
    problem:
      "Pure RL agents act well but cannot explain themselves, and social deduction games reward reasoning about what the other side knows.",
    approach: [
      "Built a SpyParty-style game with two DQN agents.",
      "A local TinyLlama model adds natural language reasoning to inform decisions.",
    ],
    outcome: ["Agents that play and can say why."],
    metrics: [],
    links: [],
  },

  {
    slug: "rappel-famille",
    title: "Rappel Famille",
    tagline: "One shared place for every family appointment: doctors, school, car insurance and the rest.",
    year: "Personal",
    role: "Designer and developer",
    domain: "Mobile · Everyday tools",
    status: "Personal",
    stack: ["Mobile app"],
    visual: "calendar",
    problem:
      "A family runs on dozens of dates spread across paper, phones and memory: a check-up, a parent-teacher meeting, the car insurance renewal. The one nobody wrote down is the one that gets missed.",
    approach: [
      "A mobile app that any family can use to log appointments by category and get reminded ahead of time.",
      "Built for my own family, and general enough for any household.",
    ],
    outcome: ["Used by my family to keep every appointment in one place."],
    metrics: [],
    links: [],
    pending: "Stack and screenshots to add.",
  },
  {
    slug: "game-analyzer",
    title: "Game Analyzer",
    tagline: "Analyse your chess games with an engine on your own computer. No uploads, no account.",
    year: "Personal",
    role: "Solo developer",
    domain: "Desktop · Chess",
    status: "Personal",
    stack: ["Desktop app", "Chess engine"],
    visual: "evaluation",
    problem:
      "Online analysis means uploading your games and waiting in a queue. A strong engine already runs fine on a laptop.",
    approach: [
      "Import a game, run a local engine over every move and plot the evaluation across the game.",
      "Blunders and missed wins are flagged so review starts where it matters.",
    ],
    outcome: ["Fully offline game review."],
    metrics: [],
    links: [],
    pending: "Stack, year and repository to add.",
  },
  {
    slug: "opening-trainer",
    title: "Opening Trainer",
    tagline: "A desktop app that drills a chess opening repertoire until the moves are automatic.",
    year: "Personal",
    role: "Solo developer",
    domain: "Desktop · Chess",
    status: "Personal",
    stack: ["Desktop app"],
    visual: "board",
    problem:
      "Opening books are easy to read and hard to remember. Real recall comes from playing the lines again and again against an opponent that sticks to your repertoire.",
    approach: [
      "Load a repertoire, then play it: the app plays the opponent's book moves and checks yours, line by line.",
      "Mistakes come back more often until they stop being mistakes.",
    ],
    outcome: ["A focused trainer for one repertoire at a time."],
    metrics: [],
    links: [],
    pending: "Stack, year and repository to add.",
  },
];

export const archive: ArchiveItem[] = [
  { title: "Oil and gas price forecasting", year: "2024", domain: "Time series · NAFTAL", stack: ["ARIMA", "SARIMA", "Regression"], summary: "2025 price forecasts for gas, oil and unleaded gasoline, validated with industry experts." },
  { title: "Wireless intrusion detection", year: "2024 – 2025", domain: "Security · ML", stack: ["Machine learning"], summary: "Real-time network intrusion detector applying ML to wireless signals." },
  { title: "Insurance claims forecasting", year: "2025", domain: "Hackathon · Actuarial", stack: ["ML", "Chain Ladder"], summary: "Finalist at Mathurance: ML combined with Chain Ladder for claim reserves." },
  { title: "Limoncetto", year: "2024 – 2025", domain: "HCI · Mobile", stack: ["UI design", "Mobile"], summary: "Ordering, reviews and promotions app for an Algerian juice startup." },
  { title: "FIFA player valuation", year: "2024", domain: "Machine learning", stack: ["Random Forest", "XGBoost"], summary: "Player price prediction with careful feature engineering." },
  { title: "Multi-factor authentication", year: "2024", domain: "Security · Web", stack: ["Face recognition", "Web"], summary: "Email, password and face recognition login with full audit logging." },
  { title: "Timetable generator", year: "2024", domain: "Optimization · C++", stack: ["C++", "Heuristics", "GUI"], summary: "Desktop timetable generator built on custom scheduling heuristics." },
  { title: "FlashFrame", year: "2023 – 2024", domain: "Mobile", stack: ["Mobile app"], summary: "Marketplace connecting people with photographers: portfolios, booking, messaging." },
  { title: "CourseSeeker", year: "2023", domain: "Web platform", stack: ["Web app"], summary: "School platform for course content, announcements and progress tracking." },
];

export const experience: Experience[] = [
  {
    period: "Jun 2026 — Now",
    organization: "SONATRACH",
    role: "AI Engineer",
    location: "TRC headquarters, Sidi Arcine, Algiers",
    kind: "Work",
    points: [],
  },
  {
    period: "2025 — 2026",
    organization: "Air Algérie",
    role: "AI Engineer, industrial final year project",
    location: "Algiers",
    kind: "Industrial project",
    points: [
      "Built and deployed on-premise a French assistant that turns questions into MDX over SSAS cubes.",
      "Fine-tuned XLM-RoBERTa for entity recognition after benchmarking five approaches.",
      "Delivered the full stack plus the business case for production adoption.",
    ],
  },
  {
    period: "Sep — Oct 2024",
    organization: "NAFTAL",
    role: "Data Science Intern",
    location: "Head office, Chéraga, Algiers",
    kind: "Internship",
    points: [
      "Forecast 2025 gas, oil and unleaded gasoline prices with ARIMA, SARIMA and regression models.",
      "Validated the forecasts with industry experts for strategic energy planning.",
    ],
  },
  {
    period: "2025",
    organization: "HAICK and School of AI Algiers",
    role: "Mentor and instructor",
    location: "Algiers",
    kind: "Teaching",
    points: [
      "Mentored teams at the HAICK 2026 Datathon on problem framing, pipelines and leaderboard strategy.",
      "Taught AI and machine learning fundamentals in hands-on workshops at the AI Camp, ESI.",
    ],
  },
];

export const skills: SkillGroup[] = [
  { name: "LLMs and NLP", items: ["Hugging Face Transformers", "Fine-tuning", "NER", "RAG", "Prompt and agent design", "Evaluation sets", "French, Arabic and Darija text"] },
  { name: "Machine learning", items: ["PyTorch", "TensorFlow", "scikit-learn", "XGBoost", "Reinforcement learning", "Time series", "Computer vision"] },
  { name: "Data and BI", items: ["SQL", "MDX", "SSAS OLAP cubes", "Pandas", "NumPy", "Big data analytics"] },
  { name: "Backend and MLOps", items: ["Python", "FastAPI", "Docker", "Nginx", "Linux", "Git", "On-premise deployment"] },
  { name: "Product", items: ["React", "TypeScript", "Flutter", "Dart", "Firebase", "WhatsApp Cloud API"] },
  { name: "Languages", items: ["Arabic, native", "French, fluent", "English, professional"] },
];

export const awards: Award[] = [
  { rank: "1st", title: "DataHack 2026", host: "CSE Club, ESI Algiers", year: "2026", detail: "Won the data science competition." },
  { rank: "2nd", title: "HAICK 2025 Datathon", host: "HAICK, Algiers", year: "2025", detail: "Core member of team Dok_tban across diverse ML tracks." },
  { rank: "Finalist", title: "Mathurance Hackathon", host: "NHSM, Algiers", year: "2025", detail: "Insurance claims forecasting with ML and Chain Ladder." },
  { rank: "Participant", title: "ADC 4.0 Datathon", host: "IEC Club, ENP Algiers", year: "2025", detail: "Five predictive challenges for BNP Paribas, Yassir and Grant Thornton." },
];

export const marquee: string[] = [
  "PyTorch",
  "Transformers",
  "XLM-RoBERTa",
  "RAG",
  "FastAPI",
  "MDX",
  "SSAS",
  "SQL",
  "Docker",
  "React",
  "Flutter",
  "WhatsApp Cloud API",
  "Reinforcement learning",
  "Time series",
];

export const education = {
  school: "ENSIA, National Higher School of Artificial Intelligence",
  degree: "Engineer's degree in Artificial Intelligence and Data Science",
  period: "2021 — 2026",
  note: "Final year project defended with distinction, viva grade Very Good.",
};
