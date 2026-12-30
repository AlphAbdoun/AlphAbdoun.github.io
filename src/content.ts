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
  lastName: "ABDOUN",
  fullName: "ABDOUN Ahcene Rayan",
  role: "AI Engineer at SONATRACH",
  headline: "I build language interfaces to enterprise data.",
  intro:
    "AI engineer at SONATRACH, graduate of ENSIA. I turn plain French and Arabic questions into correct queries, decisions and products that people actually use.",
  statement:
    "I like the unglamorous part of AI: the pipeline between a messy human question and a correct answer from a real system. Cubes, databases, documents, chess engines. Ship it on-premise, measure it honestly, and make it fast enough that nobody notices the model.",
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
    stack: ["PyTorch", "Hugging Face", "XLM-RoBERTa", "multilingual-e5", "Gemma", "vLLM", "Ollama", "FastAPI", "Flask", "SSAS", "MDX"],
    visual: "pipeline",
    problem:
      "Air Algérie's analysts keep their numbers in SSAS multidimensional cubes. Getting an answer meant writing MDX or waiting for someone who could. Non-technical staff needed to ask in plain French and trust what came back.",
    approach: [
      "An eight-stage hybrid pipeline instead of one end-to-end prompt: LLM reformulation and intent classification, a fine-tuned XLM-RoBERTa for named entities, lexicon enhancement, embedding-based measure linking, LLM semantic role assignment, dimension linking with disambiguation, then template-based MDX generation.",
      "Templates own the syntax, models own the understanding, so a generated query is valid by construction. When a linker is unsure it shows the top three candidates instead of guessing, and resumes from the user's click.",
      "Benchmarked five NER approaches on a 4,848-query French BI test set: CRF, BiLSTM-CRF, CamemBERT, XLM-RoBERTa and few-shot Gemma. CamemBERT and XLM-RoBERTa tied on micro-F1 (0.967 and 0.966); XLM-RoBERTa kept a small, steady macro-F1 lead across three seeds (0.961), so it went to production.",
      "FastAPI services for NER and chat, a Flask web layer that runs the MDX against SSAS on the Windows host, the LLM on a vLLM endpoint, and an all-local mode on Ollama for when the cluster is down.",
    ],
    outcome: [
      "Deployed on-premise at Air Algérie; non-technical users query cubes in natural language.",
      "The measure gate is calibrated on a 100-query end-to-end benchmark: at a 0.85 threshold it auto-picks on 68% of turns with 85% accuracy and asks the user on the rest.",
      "Defended June 2026 at ENSIA, viva grade Very Good, with a business study for adoption: market analysis, financial projections and FMEA risk analysis.",
    ],
    metrics: [
      { value: "8", label: "pipeline stages" },
      { value: "0.961", label: "NER macro-F1, XLM-RoBERTa" },
      { value: "85%", label: "measure accuracy when auto-picked" },
    ],
    links: [],
  },
  {
    slug: "game-analyzer",
    title: "Étude",
    tagline: "Unlimited chess.com game review on your own computer, with a local Stockfish. No uploads, no subscription.",
    year: "2026",
    role: "Solo developer",
    domain: "Desktop · Chess",
    status: "Personal",
    stack: ["Node.js", "Stockfish", "UCI", "chess.js", "JavaScript", "Server-sent events"],
    visual: "evaluation",
    images: [
      { kind: "desktop", src: "projects/game-analyzer/review.webp", alt: "Étude reviewing a game at its worst moment: board, evaluation graph, the blunder and the engine's best line", width: 1440, height: 900 },
      { kind: "desktop", src: "projects/game-analyzer/insights.webp", alt: "Étude insights: rapid rating curve, results by colour and score by time of day", width: 1440, height: 900 },
    ],
    problem:
      "Game review on chess.com is a paid subscription with daily limits, and a strong engine already runs fine on a laptop. I wanted every game reviewed, and patterns across all of them, not one game at a time.",
    approach: [
      "A small local Node server with no npm dependencies drives a native Stockfish over UCI, syncs games from the chess.com public API and imports PGN for the games the API leaves out.",
      "Every move gets a class from how much winning chance it gives up: Best, Excellent, Good, Inaccuracy, Mistake, Blunder, plus Book, Great, Brilliant and Miss. Accuracy follows Lichess's published method when chess.com has no figure.",
      "Five views in a vanilla ES-module front end: Games, Review with eval graph and best lines, Studies that turn your mistakes into puzzles, a Brilliancies gallery, and Insights across all games.",
      "Analysis runs in a background queue that survives restarts; the desktop shortcut opens it in its own app window.",
    ],
    outcome: [
      "Reviews my whole chess.com archive offline once it is synced.",
      "Built over 23 commits in October 2026, with a documented design system.",
    ],
    metrics: [
      { value: "0", label: "npm dependencies" },
      { value: "11", label: "move classes" },
      { value: "3", label: "depth presets: 12, 16, 20" },
    ],
    links: [{ label: "Source on GitHub", href: "https://github.com/AlphAbdoun/etude-chess" }],
  },
  {
    slug: "opening-trainer",
    title: "Pirc Trainer",
    tagline: "A desktop app that turns a written opening course into lines to click, drills to repeat and bots to beat.",
    year: "2026",
    role: "Solo developer",
    domain: "Desktop · Chess",
    status: "Personal",
    stack: ["Electron", "chess.js", "chessground", "Stockfish", "esbuild"],
    visual: "board",
    images: [
      { kind: "desktop", src: "projects/opening-trainer/course.webp", alt: "Pirc Trainer course view: the Austrian Attack chapter with clickable move sequences and the board", width: 1424, height: 861 },
      { kind: "desktop", src: "projects/opening-trainer/analysis.webp", alt: "Pirc Trainer analysis: accuracy for both sides, the evaluation graph and move ratings", width: 1424, height: 861 },
      { kind: "desktop", src: "projects/opening-trainer/drill.webp", alt: "Pirc Trainer drill view in the light theme with spaced-repetition decks per course part", width: 1424, height: 861 },
    ],
    problem:
      "Opening courses are easy to read and hard to remember. Real recall comes from playing the lines again and again, against an opponent that sticks to the repertoire until you leave it.",
    approach: [
      "A build step compiles my Markdown course on the Pirc Defence into an opening tree: every move fragment is resolved to a full legal game with chess.js, and a report lists the few lines that are illegal as written.",
      "Course, Tree, Drill, Play, Analysis and Plan views. Drills use spaced repetition: a clean run pushes a card to 1, 3, 7, 14, 30, 60 then 120 days; a mistake brings it back in ten minutes.",
      "Play against Stockfish at eight levels; the bot follows the course while the game is in book and switches to the engine once you leave it.",
      "Stockfish runs as three background processes for live lines, whole-game analysis and the bot, and closes with the window.",
    ],
    outcome: ["A trainer I use for one repertoire at a time, with a self-test that drives the real window and checks every drill card."],
    metrics: [
      { value: "957", label: "course lines in one tree" },
      { value: "390", label: "drill cards" },
      { value: "8", label: "bot levels" },
    ],
    links: [],
  },
  {
    slug: "rappel-famille",
    title: "Rappel Famille",
    tagline: "One shared place for every family appointment: doctors, prescriptions, insurance and the rest.",
    year: "2026",
    role: "Designer and developer",
    domain: "Mobile · Everyday tools",
    status: "Personal",
    stack: ["Flutter", "Dart", "Firebase", "Cloud Firestore", "Local notifications"],
    visual: "calendar",
    images: [
      { kind: "mobile", src: "projects/rappel-famille/screens.webp", alt: "Rappel Famille on three phones: upcoming appointments, the family list and the new appointment form, with demo data", width: 1600, height: 1000 },
    ],
    problem:
      "A family runs on dozens of dates spread across paper, phones and memory: a check-up, a prescription renewal, the car insurance. The one nobody wrote down is the one that gets missed.",
    approach: [
      "An Android app in French that replaces the sheet on the fridge: appointments per person and category, with an exact date, only a month (a call to make) or no date yet.",
      "Reminders a week before at 9h and the day before at 19h by default, planned by pure, unit-tested logic; recurring items roll over monthly or yearly.",
      "Family sharing without accounts: anonymous Firebase sign-in and one shared family code, with Firestore queuing writes offline.",
      "A one-page A4 print mode for the fridge, and backup export and restore.",
    ],
    outcome: ["Used by my family, installed from a signed release APK.", "Screens shown here use invented demo data."],
    metrics: [
      { value: "23", label: "automated tests" },
      { value: "2", label: "reminders per appointment by default" },
      { value: "0", label: "accounts needed" },
    ],
    links: [],
  },
  {
    slug: "khaliya",
    title: "Khaliya",
    tagline: "Find the damaged cells in a solar module from one electroluminescence image, with a heat map of each defect.",
    year: "2026",
    role: "ML engineer, end to end",
    domain: "Solar energy · Computer vision",
    status: "Personal",
    stack: ["Python", "PyTorch", "scikit-learn", "FastAPI", "React", "TypeScript", "Docker"],
    visual: "cells",
    images: [
      { kind: "desktop", src: "projects/khaliya/mono.webp", alt: "Khaliya viewer on a monocrystalline test module: cells bordered by defect probability, red heat maps on inactive areas, the experts' defective cells ringed, and a zoom on one cell with its grade probabilities", width: 1560, height: 960 },
      { kind: "desktop", src: "projects/khaliya/poly.webp", alt: "Khaliya viewer on a cracked polycrystalline test module: 42 of 44 defective cells caught with no false alarms", width: 1560, height: 960 },
    ],
    problem:
      "Electroluminescence imaging shows cracks, broken fingers and dead areas in solar cells, but someone still has to look at every cell of every module. A model is only useful there if it works on modules it has never seen, says how sure it is, and shows where it sees the defect.",
    approach: [
      "ELPV dataset, 2,624 cells from 44 modules graded by experts; nine whole modules held out for testing and every other choice made on out-of-fold scores of the rest.",
      "Gradient boosting on exposure-normalised image features against residual CNNs trained from scratch, one per fold, with an ordinal head over the four defect grades and eight-view averaging.",
      "Per-threshold calibration fitted out of fold, a blend with the boosting model, and class activation heat maps for every cell.",
      "Whole-module scanning: cells cut along the dark gaps, layout and mono or poly type detected, then a FastAPI service and command line returning JSON, CSV or an annotated picture.",
      "React and TypeScript viewer with the module map, heat maps, a movable flagging threshold, cell zoom and comparison with the experts' grades, packaged with Docker Compose.",
    ],
    outcome: [
      "On the nine held-out modules, scanned from whole module images, defective cells are flagged with 92 % precision and an F1 of 0.76, and the stated probability is within 4 points of the observed rate.",
      "Layout and cell type were found correctly on all nine test modules, and a module is scored with heat maps in about 5 seconds on a CPU.",
    ],
    metrics: [
      { value: "92 %", label: "precision on unseen modules" },
      { value: "0.87", label: "AUC from whole module images" },
      { value: "0.04", label: "calibration error of the probability" },
    ],
    links: [{ label: "Source on GitHub", href: "https://github.com/AlphAbdoun/khaliya" }],
  },
  {
    slug: "tabaqa",
    title: "Tabaqa",
    tagline: "Read a well log file and label the rock type every 15 cm, with a confidence that means what it says.",
    year: "2026",
    role: "ML engineer, end to end",
    domain: "Geoscience · FORCE 2020 well logs",
    status: "Personal",
    stack: ["Python", "scikit-learn", "PyTorch", "FastAPI", "React", "TypeScript", "Docker"],
    visual: "strata",
    images: [
      { kind: "desktop", src: "projects/tabaqa/well.webp", alt: "Tabaqa viewer: gamma ray, resistivity, density-neutron and sonic tracks beside the predicted lithology column, its confidence and the lithology recorded in the file", width: 1560, height: 960 },
      { kind: "desktop", src: "projects/tabaqa/detail.webp", alt: "Tabaqa viewer zoomed on a carbonate interval, with red marks where the prediction disagrees with the file and class probabilities at the cursor", width: 1560, height: 960 },
    ],
    problem:
      "Geologists label rock types along a well by hand, from logs that are often incomplete: a density or sonic run is missing, units differ between contractors and curves have a dozen names. A model is only useful there if it reads real LAS files, copes with missing curves and says how sure it is at each depth.",
    approach: [
      "FORCE 2020 data, 98 training wells and 20 test wells from the Norwegian shelf, scored with the competition's penalty matrix and always validated with whole wells held out.",
      "Gradient boosting on depth-window features against a sequence model of dilated convolutions and a bidirectional GRU, trained with curve dropout and a penalty-aware loss, then temperature-calibrated.",
      "A per-sample ensemble that averages the two where density, neutron and sonic were logged and trusts the sequence model alone elsewhere.",
      "A LAS reader that maps curve aliases, converts units and depth, and resamples to the training grid; a FastAPI service returning JSON, CSV or a new LAS file.",
      "React and TypeScript well-log viewer with log tracks, a lithology column in mud-log symbols, confidence and disagreements with the file, packaged with Docker Compose.",
    ],
    outcome: [
      "On the ten hidden test wells read from their original LAS files, 77.5 % of samples labelled correctly with a penalty score of -0.571, in 1 to 2 seconds a well.",
      "Without the stratigraphic column, the sequence model and ensemble take the hidden-test score from -0.727 to -0.548, and stay within about 0.1 when key curves are removed.",
    ],
    metrics: [
      { value: "77.5 %", label: "accuracy on hidden test wells from LAS" },
      { value: "-0.548", label: "hidden-test penalty score, logs only" },
      { value: "0.028", label: "calibration error of the confidence" },
    ],
    links: [{ label: "Source on GitHub", href: "https://github.com/AlphAbdoun/tabaqa" }],
  },
  {
    slug: "raqib",
    title: "Raqib",
    tagline: "Predict how many cycles each engine has left, with a calibrated range, and warn before it fails.",
    year: "2026",
    role: "ML engineer, end to end",
    domain: "Predictive maintenance · NASA C-MAPSS",
    status: "Personal",
    stack: ["Python", "scikit-learn", "PyTorch", "FastAPI", "React", "TypeScript", "Docker"],
    visual: "evaluation",
    images: [
      { kind: "desktop", src: "projects/raqib/fleet.webp", alt: "Raqib fleet dashboard: 24 engines ranked by remaining useful life with 80 percent ranges, and the selected engine's RUL trend falling toward zero with its sensor sparklines", width: 1440, height: 900 },
      { kind: "desktop", src: "projects/raqib/alerts.webp", alt: "Raqib dashboard lower half: active maintenance alerts per engine with acknowledge buttons, and per-sensor drift bars against the 0.2 stability limit", width: 1440, height: 900 },
    ],
    problem:
      "Turbofan engines wear out gradually, but the sensors that record it are noisy and shift with every flight condition. Maintenance teams need a remaining-life estimate they can trust, a range that means what it says, and an early sign when an engine stops behaving like a healthy one.",
    approach: [
      "Preprocessing fitted on training engines only: flat sensors dropped, flight conditions found by clustering the operating settings, each sensor standardised within its condition, validation always split by engine.",
      "Gradient boosting on window features (level, spread, slope, change) against ridge, a 1D CNN and an LSTM averaged over five seeds; the boosting model stayed the most accurate on all four sets.",
      "Intervals from quantile models, conformally calibrated on held-out engines separately for near-failure, mid-life and healthy engines, which lifted coverage on the two-fault sets from 0.71 and 0.74 to above 0.8.",
      "PCA health monitoring (T2 and SPE) fitted on early-life cycles, PSI drift checks against training data, and a FastAPI service that reassesses each engine on every reading and raises alerts.",
      "React and TypeScript fleet dashboard, and a Docker Compose stack that fetches the data, trains, serves and replays a fleet.",
    ],
    outcome: [
      "Test RMSE of 13.6 to 14.3 cycles across the four C-MAPSS sets, with 80 % ranges covering 82 to 86 % of engines.",
      "On held-out engines replayed through the live service, every engine was warned before failing, a median of 28 to 30 cycles ahead.",
    ],
    metrics: [
      { value: "13.6", label: "test RMSE on FD001, cycles" },
      { value: "0.82–0.86", label: "coverage of the 80 % range" },
      { value: "100 %", label: "held-out engines warned before failure" },
    ],
    links: [{ label: "Source on GitHub", href: "https://github.com/AlphAbdoun/raqib" }],
  },
  {
    slug: "doublon",
    title: "Doublon",
    tagline: "Find duplicate photos, resized and recompressed copies included, and keep only the best one.",
    year: "2026",
    role: "Designer and developer",
    domain: "Desktop · Everyday use",
    status: "Personal",
    stack: ["Python", "PySide6 (Qt 6)", "Pillow", "NumPy", "SQLite", "pytest"],
    visual: "board",
    images: [
      { kind: "desktop", src: "projects/doublon/similar.webp", alt: "Doublon window: a group of three near-identical photos from a holiday folder, a phone backup and WhatsApp, with the full-size original marked to keep, using invented demo images", width: 1440, height: 900 },
      { kind: "desktop", src: "projects/doublon/exact.webp", alt: "Doublon window showing two byte-identical copies, the group list with the space each group frees, and the trash and move buttons, using invented demo images", width: 1440, height: 900 },
    ],
    problem:
      "Family photo folders fill up with the same picture several times: the original, the WhatsApp copy, the phone backup, an edited export. Byte comparison only catches exact copies, and deleting by hand is slow and risky.",
    approach: [
      "Two 64-bit perceptual hashes per photo after EXIF rotation: a difference hash on a 9x8 thumbnail and a DCT hash on the 8x8 lowest frequencies of a 32x32 thumbnail. A pair matches only when both are within the chosen Hamming distance.",
      "A BK-tree prunes the search with the triangle inequality instead of comparing every pair, and union-find joins matches into groups with byte-identical copies folded in.",
      "Each group keeps the copy with the most pixels, then the least compressed file; the rest go to the system trash or to a folder that mirrors their original place. Nothing is deleted outright.",
      "Hashes are cached in SQLite by path, size and modification time, JPEGs are decoded at reduced size, and photos are hashed in parallel off the UI thread.",
    ],
    outcome: ["A Qt desktop app plus a command line scan with CSV reports, tested on Linux, Windows and macOS.", "Screens shown here use invented demo images."],
    metrics: [
      { value: "28", label: "automated tests" },
      { value: "2", label: "perceptual hashes per photo" },
      { value: "0", label: "files deleted outright" },
    ],
    links: [{ label: "Source on GitHub", href: "https://github.com/AlphAbdoun/doublon" }],
  },
  {
    slug: "kharja",
    title: "Kharja",
    tagline: "Split the costs of a trip or an outing and settle up with the fewest transfers, offline.",
    year: "2026",
    role: "Designer and developer",
    domain: "Web · Everyday use",
    status: "Personal",
    stack: ["Svelte 5", "TypeScript", "Vite", "Vitest", "PWA"],
    visual: "board",
    images: [
      { kind: "desktop", src: "projects/kharja/screens.webp", alt: "Kharja on a phone: the expenses of a weekend group, each person's balance, and the four transfers that settle it, with invented demo data", width: 1440, height: 900 },
      { kind: "desktop", src: "projects/kharja/form.webp", alt: "Kharja home screen with a group list and the new expense form split equally between five people, with invented demo data", width: 1440, height: 900 },
    ],
    problem:
      "After a weekend away or a dinner, someone always ends up doing the sums in a chat: who paid the flat, who paid the fuel, and who now owes whom. The usual apps want everyone to sign up, and their transfer lists are longer than they need to be.",
    approach: [
      "Expenses split equally, by shares or by exact amounts, in integer centimes with largest-remainder rounding so every share adds up to the total.",
      "Settlement looks for the largest number of subgroups whose balances sum to zero, with a dynamic program over subsets, which gives the minimum number of transfers for up to 16 people; larger groups fall back to a greedy match.",
      "A group can be shared as a link that carries the whole group, compressed and base64url encoded in the URL fragment, so nothing is uploaded; imported data is validated before it is saved.",
      "Reimbursements are recorded as transfers, so marking one as paid updates every balance at once.",
    ],
    outcome: ["An installable app that works offline, with no account and no server.", "Screens shown here use invented demo data."],
    metrics: [
      { value: "49", label: "automated tests" },
      { value: "n − k", label: "transfers, k zero-sum subgroups" },
      { value: "0", label: "servers or accounts" },
    ],
    links: [{ label: "Source on GitHub", href: "https://github.com/AlphAbdoun/kharja" }],
  },
  {
    slug: "facture-dz",
    title: "Facture DZ",
    tagline: "Invoices and quotes that follow Algerian rules, made offline in the browser.",
    year: "2026",
    role: "Designer and developer",
    domain: "Web · Small business",
    status: "Personal",
    stack: ["React", "TypeScript", "Vite", "Vitest", "PWA"],
    visual: "board",
    images: [
      { kind: "desktop", src: "projects/facture-dz/editor.webp", alt: "Facture DZ editor: an issued invoice with two lines next to its A4 preview, showing TVA, the cash stamp duty and the amount in French and Arabic words, with demo data", width: 1440, height: 900 },
      { kind: "desktop", src: "projects/facture-dz/documents.webp", alt: "Facture DZ document list with totals, status badges and search, filled with demo data", width: 1440, height: 900 },
    ],
    problem:
      "Freelancers and small shops in Algeria still write invoices in Word or Excel. The legal mentions, the TVA per rate, the stamp duty on cash payments and the amount in words are easy to get wrong, and most invoicing tools ignore them.",
    approach: [
      "Invoices and quotes carry the mentions the law asks for: NIF, RC, NIS and AI for both parties, numbering that is chronological and gap-free per year, and cancelled invoices that stay in the series.",
      "Money is kept as integer centimes; TVA at 19, 9 or 0 % is computed once per rate, and the IFU regime drops it with the printed mention.",
      "Stamp duty on cash payments follows the 2025 finance law brackets, rounded per started 100 DA with a 5 DA minimum; card and transfer payments are exempt.",
      "Amounts are written out in French and in Arabic with the right noun agreement, and an A4 print stylesheet turns each document into a one-page PDF.",
      "Everything stays in the browser: local storage, JSON backup and restore, and an installable offline app.",
    ],
    outcome: ["Quotes convert to invoices in one step, issued documents are locked, and the whole app works with no account and no server.", "Screens shown here use invented demo data."],
    metrics: [
      { value: "55", label: "automated tests" },
      { value: "2", label: "languages for amounts in words" },
      { value: "0", label: "servers or accounts" },
    ],
    links: [{ label: "Source on GitHub", href: "https://github.com/AlphAbdoun/facture-dz" }],
  },
  {
    slug: "hamma-trees",
    title: "Hamma Trees",
    tagline: "Recognise ten tree species from video, flag the ones never seen, and rank the look-alikes.",
    year: "2026",
    role: "ML engineer",
    domain: "Computer vision · EXAI 2026",
    status: "Competition",
    stack: ["PyTorch", "DINOv2", "SigLIP 2", "EVA-02", "BioCLIP 2", "MobileNetV4", "Knowledge distillation"],
    visual: "species",
    problem:
      "Ten species of the Jardin d'Essai du Hamma, learned from a few videos, then tested on photos taken differently, some of them of species that are not in training. Each photo needs a label, an unknown score and its three closest look-alikes, under a 5M-parameter limit.",
    approach: [
      "Picked sharp, diverse frames from 57 training videos, then embedded them with eight frozen foundation models at four rotations as a teacher.",
      "Distilled the teacher into a 3.42M-parameter MobileNetV4 student with cross-entropy, cosine alignment to the teacher descriptor and KL on its class probabilities.",
      "Scored unknown species from nearest-neighbour and prototype distances, and blended prototypes with the head posterior for look-alikes.",
      "When the size limit was lifted, moved to a ten-backbone ensemble with BioCLIP 2 zero-shot and photo-domain self-training.",
    ],
    outcome: ["A deployable model under the limit that matches its teacher on video cross-validation, and a documented path to the larger ensemble."],
    metrics: [
      { value: "3.42M", label: "parameters, deployed student" },
      { value: "0.878", label: "macro-F1, video cross-validation" },
      { value: "0.98", label: "AUROC for unseen species" },
    ],
    links: [],
  },
  {
    slug: "secure-folder",
    title: "Secure Folder",
    tagline: "A private, offline vault for photos, videos and files on Android.",
    year: "2026",
    role: "Solo developer",
    domain: "Mobile · Security",
    status: "Personal",
    stack: ["Kotlin", "Jetpack Compose", "Google Tink", "Android Keystore"],
    visual: "vault",
    images: [
      { kind: "mobile", src: "projects/secure-folder/screens.webp", alt: "Secure Folder on two phones: the PIN lock screen and the vault grid with test photos", width: 1600, height: 1000 },
    ],
    problem:
      "Gallery hiding features keep files in plain sight of any app with storage access. I wanted real encryption, a key the phone's hardware holds, and nothing that can leave the device.",
    approach: [
      "Everything is sealed with Tink streaming AES-256-GCM; the vault key is wrapped by the PIN and by biometric unlock, with a lockout that survives clock changes.",
      "No internet permission at all. Move files in from the share sheet; originals are removed only after the encrypted copy is verified, and any that could not be removed are reported.",
      "Locks as soon as you leave, blocks screenshots and the recent-apps preview, and streams encrypted video without writing it out.",
      "One password-protected .sfvault file backs up the whole vault.",
    ],
    outcome: ["Signed release APK installed on my phone. Screens shown here are from a review build with test photos."],
    metrics: [
      { value: "87", label: "unit tests" },
      { value: "AES-256", label: "GCM streaming encryption" },
      { value: "0", label: "network permissions" },
    ],
    links: [],
  },
  {
    slug: "dhakirat-el-djazair",
    title: "Dhakirat El Djazair",
    tagline: "Search and quizzes over the Algerian school history curriculum, in Arabic.",
    year: "2024 – 2025",
    role: "NLP engineer",
    domain: "NLP · Retrieval",
    status: "Academic",
    stack: ["Python", "Sentence Transformers", "FAISS", "gensim", "scikit-learn", "BeautifulSoup"],
    visual: "retrieval",
    images: [
      { kind: "desktop", src: "projects/dhakirat-el-djazair/assistant.webp", alt: "Interface design of the Dhakirat El Djazair assistant in Arabic: answers about the revolution and the Soummam congress with curriculum sources, a card of the day and a quiz in progress", width: 1440, height: 900 },
      { kind: "desktop", src: "projects/dhakirat-el-djazair/review.webp", alt: "Interface design of the Dhakirat El Djazair review screen: a quiz question on the Soummam congress, a flashcard with spaced repetition and the user's decks", width: 1440, height: 900 },
    ],
    problem:
      "General models are vague and often wrong on Algerian history. Students need answers grounded in the curriculum they are tested on, in Arabic.",
    approach: [
      "Scraped and OCR'd the history curriculum from middle school to the baccalaureate into a structured corpus of lessons, dates, events and historical figures.",
      "Compared retrievers on Arabic text: TF-IDF, Word2Vec and multilingual embeddings (gte-multilingual, Jina v3) over FAISS, with and without stemming and lemmatisation, scored by precision, MRR and nDCG.",
      "Generated quizzes from the dates and events dataset.",
    ],
    outcome: ["A grounded retrieval layer and a quiz mode built on the same sources."],
    metrics: [],
    links: [],
  },
];

export const archive: ArchiveItem[] = [
  { title: "Streaming network forecasting", year: "2026", domain: "Time series · Competition", stack: ["LightGBM", "XGBoost", "Stacking"], summary: "Forecast player buffer, TCP goodput and round-trip time 10 to 30 s ahead from 30 s of telemetry, with a stacked ensemble." },
  { title: "Marketplace deal hunter", year: "2026", domain: "LLM · Automation", stack: ["Ollama", "Qwen 2.5", "Playwright", "SQLite"], summary: "A local LLM reads messy multilingual listings, extracts specs and ranks the best-value deals, with phone alerts." },
  { title: "NANI?! anime quiz", year: "2026", domain: "Web game", stack: ["Node.js", "JavaScript"], summary: "Guessing game for family nights with a shared leaderboard over home Wi-Fi, zero dependencies and 53 tests." },
  { title: "Voisinage", year: "2026", domain: "Web platform", stack: ["NestJS", "Prisma", "PostgreSQL", "React"], summary: "Residence management platform: buildings, tenants, reservations, maintenance and a neighbourhood marketplace." },
  { title: "Oil and gas price forecasting", year: "2024", domain: "Time series · NAFTAL", stack: ["ARIMA", "SARIMA", "Regression"], summary: "2025 price forecasts for gas, oil and unleaded gasoline, validated with industry experts." },
  { title: "Wireless intrusion detection", year: "2024 – 2025", domain: "Security · ML", stack: ["Random forest", "PCA", "Suricata"], summary: "Flow classifier that labels live Suricata traffic, tested against a SYN-flood generator." },
  { title: "LLM-assisted spy game", year: "2025", domain: "Reinforcement learning · LLMs", stack: ["Python", "Reinforcement learning", "Flask"], summary: "SpyParty-style social deduction game with reinforcement learning agents and a local LLM." },
  { title: "Insurance claims forecasting", year: "2025", domain: "Hackathon · Actuarial", stack: ["ML", "Chain Ladder"], summary: "Finalist at Mathurance: ML combined with Chain Ladder for claim reserves." },
  { title: "Limoncetto", year: "2024 – 2025", domain: "HCI · Mobile", stack: ["UI design", "Mobile"], summary: "Ordering, reviews and promotions app for an Algerian juice startup." },
  { title: "FIFA player valuation", year: "2024", domain: "Machine learning", stack: ["Random Forest", "XGBoost"], summary: "Player price prediction with careful feature engineering." },
  { title: "Multi-factor authentication", year: "2024", domain: "Security · Web", stack: ["Node.js", "Express", "TOTP", "scrypt"], summary: "Password and authenticator-app sign-in with lockout, signed sessions and an audit log, tested against the RFC vectors." },
  { title: "Timetable generator", year: "2024", domain: "Optimization · C++", stack: ["C++", "Heuristics", "GUI"], summary: "Desktop timetable generator built on custom scheduling heuristics." },
  { title: "FlashFrame", year: "2023 – 2024", domain: "Mobile", stack: ["Flutter", "Firebase"], summary: "Marketplace connecting people with photographers: portfolios, booking, messaging." },
  { title: "Odoo module", year: "2025", domain: "ERP", stack: ["Odoo", "Python", "Docker Compose"], summary: "Custom Odoo addon developed in a Docker Compose environment." },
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
  { name: "LLMs and NLP", items: ["Hugging Face Transformers", "Fine-tuning", "NER", "Retrieval and RAG", "FAISS", "vLLM and Ollama", "Evaluation sets", "French and Arabic text"] },
  { name: "Machine learning", items: ["PyTorch", "TensorFlow", "scikit-learn", "XGBoost", "LightGBM", "Computer vision", "Knowledge distillation", "Time series", "Reinforcement learning"] },
  { name: "Data and BI", items: ["SQL", "MDX", "SSAS OLAP cubes", "Pandas", "NumPy", "Big data analytics"] },
  { name: "Backend and MLOps", items: ["Python", "FastAPI", "Flask", "Node.js", "Docker", "Linux", "Git", "On-premise deployment"] },
  { name: "Product", items: ["React", "TypeScript", "Flutter", "Dart", "Firebase", "Kotlin", "Jetpack Compose", "Electron"] },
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
  "FAISS",
  "FastAPI",
  "MDX",
  "SSAS",
  "vLLM",
  "Flutter",
  "Kotlin",
  "Electron",
  "Stockfish",
  "LightGBM",
  "Computer vision",
  "Time series",
];

export const education = {
  school: "ENSIA, National Higher School of Artificial Intelligence",
  degree: "Engineer's degree in Artificial Intelligence and Data Science",
  period: "2021 — 2026",
  note: "Final year project defended with distinction, viva grade Very Good.",
};
