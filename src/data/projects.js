// Portfolio data curated by Gopi Krishna N.
// Every metric is pulled directly from held-out evaluations, model metric files,
// and automated test suites across the repositories.

export const PROFILE = {
  name: "Gopi Krishna N",
  monogram: "GK",
  role: "AI/ML Engineer & Python Full Stack Developer",
  location: "Bengaluru, India",
  status: "Project Engineer Intern at Pantech Solutions · Open to AI/ML & Full Stack roles",
  email: "krishnagopi5600@gmail.com",
  phone: "+91-8088337794",
  phoneRaw: "8088337794",
  github: "https://github.com/gopi-krishna-ai",
  linkedin: "https://www.linkedin.com/in/gopi-krishna-ai/",
  hackerrank: "https://www.hackerrank.com/certificates/04ca97b7875d",
  sectionAHub: "https://gopi-krishna-ai.github.io/section-a-projects/",
  sectionARepo: "https://github.com/gopi-krishna-ai/section-a-projects",
  resumePdf: "/Gopi_Krishna_N_Resume.pdf",
};

export const LEDGER_STATS = [
  { value: "25+", label: "Shipped AI & full-stack apps" },
  { value: "650K+", label: "Real data rows evaluated on" },
  { value: "100+", label: "Automated tests passing" },
  { value: "22", label: "Live demos in Section A" },
];

// Top 3 flagship case studies requested for spotlight display.
export const FEATURED_SPOTLIGHTS = [
  {
    id: "contractguard",
    eyebrow: "01 · Grounded LLM Harness & Multi-Tenant SaaS",
    name: "ContractGuard",
    subtitle: "AI Contract Review Platform for MSAs & NDAs",
    description:
      "Built a multi-tenant legal contract review app that parses PDF and DOCX agreements, surfaces clause-level risks via hybrid pgvector + full-text retrieval over 4,729 CUAD clauses, and locks exports behind an explicit human-approval gate.",
    primaryMetric: "21 / 21",
    primaryMetricLabel: "Valid citations · 0 hallucinations",
    secondaryMetrics: [
      { label: "CUAD index", value: "4,729 clauses" },
      { label: "Backend API", value: "20 FastAPI routes" },
      { label: "Test suite", value: "49 pytest tests" },
    ],
    pipeline: [
      "PDF / DOCX Parse",
      "0.7 pgvector + 0.3 ts_rank",
      "Citation & Confidence Gate",
      "HTTP 409 Human Sign-Off",
    ],
    engineeringNote:
      "Enforced firm-level isolation with Clerk/Supabase JWT checks, blocked audit_log mutations via PostgreSQL triggers, wired Stripe credit billing (HTTP 402 atomic holds & refunds), and added JSON /metrics (p50/p95).",
    stack: [
      "Next.js 15",
      "TypeScript",
      "FastAPI",
      "PostgreSQL (pgvector)",
      "Gemini Embeddings",
      "Stripe",
      "Docker",
    ],
    liveUrl: "https://gopi-krishna-ai.github.io/ContractGuard/",
    repoUrl: "https://github.com/gopi-krishna-ai/ContractGuard",
    sectionUrl: null,
    statusNote: null,
  },
  {
    id: "sentionet",
    eyebrow: "02 · Section A Spotlight · NLP & Audio AI",
    name: "SentioNet",
    subtitle: "Real-Time Text & Speech Sentiment Analysis",
    description:
      "Dual-engine sentiment platform combining a TF-IDF + Logistic Regression text classifier trained on 80,000 Sentiment140 tweets with acoustic audio signal analysis and three transparent rule-based decision-support agents.",
    primaryMetric: "84.7%",
    primaryMetricLabel: "Sentiment140 text accuracy (78.8% browser checkpoint)",
    secondaryMetrics: [
      { label: "Training corpus", value: "80K tweets" },
      { label: "Neutral band", value: "|p - 0.5| < 0.12" },
      { label: "Agents", value: "Support · Engage · Escalate" },
    ],
    pipeline: [
      "Clean Text / Audio Clip",
      "TF-IDF + LogReg / Web Audio DSP",
      "Token Coefficient Weights",
      "3 Role-Based Agents",
    ],
    engineeringNote:
      "Instead of returning a black-box label, every prediction surfaces the exact vocabulary coefficients that pushed it positive or negative, plus an interactive browser model synced directly from the repo dataset.",
    stack: [
      "Python",
      "Flask",
      "scikit-learn",
      "TF-IDF + LogReg",
      "Librosa (MFCC)",
      "Web Audio API",
    ],
    liveUrl: "https://gopi-krishna-ai.github.io/Real-Time-Sentiment-Analysis-SentioNet/",
    sectionUrl:
      "https://github.com/gopi-krishna-ai/section-a-projects/tree/main/projects/Real-Time-Sentiment-Analysis-SentioNet",
    repoUrl: "https://github.com/gopi-krishna-ai/Real-Time-Sentiment-Analysis-SentioNet",
    demoUrlSectionA:
      "https://gopi-krishna-ai.github.io/section-a-projects/demos/Real-Time-Sentiment-Analysis-SentioNet/",
  },
  {
    id: "agrimitra",
    eyebrow: "03 · Section A Spotlight · Agritech ML & Full Stack",
    name: "AgriMitra AI",
    subtitle: "Multilingual Crop & Fertilizer Recommender + Marketplace",
    description:
      "Five-language agritech platform (English, Kannada, Hindi, Telugu, Tamil) combining a 22-crop Random Forest recommender, a 7-grade fertilizer model, a farming knowledge-base assistant, and an SQLAlchemy farmer marketplace.",
    primaryMetric: "99.55%",
    primaryMetricLabel: "Held-out accuracy across 22 crops (2,200 rows)",
    secondaryMetrics: [
      { label: "Fertilizer model", value: "7 grades · 100% split" },
      { label: "Languages", value: "EN · KN · HI · TE · TA" },
      { label: "Database", value: "SQLite + SQLAlchemy" },
    ],
    pipeline: [
      "Soil NPK, pH & Rainfall",
      "22-Class Crop Random Forest",
      "7-Grade Fertilizer Pipeline",
      "Multilingual Advisory & Cart",
    ],
    engineeringNote:
      "Built explicit column alias resolution (handling dataset typos like 'Temparature' and 'pH_Value') so predictions match training feature order identically, and shipped the live Random Forest ensemble straight to GitHub Pages.",
    stack: [
      "Python",
      "Flask",
      "SQLAlchemy",
      "scikit-learn",
      "Random Forest",
      "deep-translator",
    ],
    liveUrl: "https://gopi-krishna-ai.github.io/AgriMitra-AI/",
    sectionUrl: "https://github.com/gopi-krishna-ai/section-a-projects/tree/main/projects/AgriMitra-AI",
    repoUrl: "https://github.com/gopi-krishna-ai/AgriMitra-AI",
    demoUrlSectionA: "https://gopi-krishna-ai.github.io/section-a-projects/demos/AgriMitra-AI/",
  },
];

// Recent standalone full-stack & LLM systems on github.com/gopi-krishna-ai
export const STANDALONE_SYSTEMS = [
  {
    name: "Multi-Provider LLM Chat Harness",
    repoSlug: "chatbot",
    tag: "Python · Flask · SQLite",
    blurb:
      "Provider-agnostic chat workspace routing across Anthropic, OpenAI, Gemini, Groq, OpenRouter, and local Ollama with typed fault codes (network, auth, model, quota, format) and SQLite conversation memory.",
    metric: "39 unit tests",
    metricNote: "mocked multi-provider harness",
    stack: ["Python", "Flask", "SQLite", "Anthropic / OpenAI / Gemini", "pytest"],
    repoUrl: "https://github.com/gopi-krishna-ai/chatbot",
    liveUrl: null,
  },
  {
    name: "Pure Picks / Namma Dairy",
    repoSlug: "namma-dairy",
    tag: "Next.js 14 · TypeScript · Prisma",
    blurb:
      "Bengaluru farm-to-door e-commerce platform with dual customer & admin JWT RBAC portals, fractional weight pricing, custom cuts, simulated Razorpay checkout, and GST invoices.",
    metric: "Full RBAC",
    metricNote: "Next.js 14 + Prisma + JWT",
    stack: ["Next.js 14", "TypeScript", "Prisma", "Tailwind CSS", "Razorpay"],
    repoUrl: "https://github.com/gopi-krishna-ai/namma-dairy",
    liveUrl: null,
  },
  {
    name: "AI Resume Screening System",
    repoSlug: "ResumeScreeningProject",
    tag: "Earlier Work · NLP Screening",
    blurb:
      "Analyses candidate resumes against job descriptions using TF-IDF cosine similarity and NLTK text preprocessing to rank role fit across multiple submissions.",
    metric: "TF-IDF + NLTK",
    metricNote: "Python + Streamlit",
    stack: ["Python", "Streamlit", "scikit-learn", "NLTK", "PyPDF2"],
    repoUrl: "https://github.com/gopi-krishna-ai/ResumeScreeningProject",
    liveUrl: "https://resumescreeningproject.streamlit.app/",
  },
];

export const ARCHIVE_CATEGORIES = [
  { id: "all", label: "All Section A" },
  { id: "ml", label: "Machine Learning" },
  { id: "cv", label: "Computer Vision" },
  { id: "nlp", label: "NLP & Audio" },
  { id: "security", label: "Cybersecurity" },
  { id: "web", label: "Full Stack & EdTech" },
];

const sectionFolder = (folder) =>
  `https://github.com/gopi-krishna-ai/section-a-projects/tree/main/projects/${folder}`;

// Complete 22-project Section A catalog — every URL verified against GitHub & GitHub Pages.
export const SECTION_A_PROJECTS = [
  {
    name: "AgriMitra AI",
    folder: "AgriMitra-AI",
    category: "ml",
    tag: "Agritech ML & Marketplace",
    blurb:
      "Multilingual (5 Indian languages) crop and fertilizer recommendation engine paired with an AI farming assistant and SQLAlchemy marketplace.",
    metric: "99.55%",
    metricNote: "22-crop Random Forest (2,200 rows)",
    stack: ["Python", "Flask", "Random Forest", "SQLAlchemy"],
    liveUrl: "https://gopi-krishna-ai.github.io/AgriMitra-AI/",
    codeUrl: sectionFolder("AgriMitra-AI"),
    repoUrl: "https://github.com/gopi-krishna-ai/AgriMitra-AI",
  },
  {
    name: "SentioNet Sentiment Analysis",
    folder: "Real-Time-Sentiment-Analysis-SentioNet",
    category: "nlp",
    tag: "NLP & Audio AI",
    blurb:
      "Real-time text sentiment classifier with word-level weight explanations, 3 emotion-aware agents, and speech audio inspection.",
    metric: "84.7%",
    metricNote: "Sentiment140 + MFCC pipeline",
    stack: ["Python", "Flask", "TF-IDF", "Librosa"],
    liveUrl: "https://gopi-krishna-ai.github.io/Real-Time-Sentiment-Analysis-SentioNet/",
    codeUrl: sectionFolder("Real-Time-Sentiment-Analysis-SentioNet"),
    repoUrl: "https://github.com/gopi-krishna-ai/Real-Time-Sentiment-Analysis-SentioNet",
  },
  {
    name: "Cybersecurity Toolkit",
    folder: "Cybersecurity-Toolkit",
    category: "security",
    tag: "Phishing ML & Security Suite",
    blurb:
      "All-in-one defensive dashboard combining ML phishing URL detection, password entropy checks, SHA-256 hashing, port scanning, and log analysis.",
    metric: "88.1% F1",
    metricNote: "641K URLs · pruned 262 MB → 51 MB",
    stack: ["Random Forest", "Flask", "SQLite", "scikit-learn"],
    liveUrl: "https://gopi-krishna-ai.github.io/Cybersecurity-Toolkit/",
    codeUrl: sectionFolder("Cybersecurity-Toolkit"),
    repoUrl: "https://github.com/gopi-krishna-ai/Cybersecurity-Toolkit",
  },
  {
    name: "GuardPath AI",
    folder: "GuardPath-AI",
    category: "ml",
    tag: "Geospatial Route Safety",
    blurb:
      "Scores urban travel routes across Bengaluru wards using real police alert logs and recommends safer paths with SOS alerts.",
    metric: "94.2% acc",
    metricNote: "207,617 Bengaluru police records",
    stack: ["Random Forest", "Flask", "Leaflet", "Python"],
    liveUrl: "https://gopi-krishna-ai.github.io/GuardPath-AI/",
    codeUrl: sectionFolder("GuardPath-AI"),
    repoUrl: "https://github.com/gopi-krishna-ai/GuardPath-AI",
  },
  {
    name: "AI Manufacturing Defect Detection",
    folder: "AI-Manufacturing-GradCAM",
    category: "cv",
    tag: "Computer Vision & Grad-CAM",
    blurb:
      "Industrial casting inspection CNN pipeline with Grad-CAM visual heatmaps highlighting defect regions for human operators.",
    metric: "96.4% acc",
    metricNote: "CNN + Grad-CAM localization",
    stack: ["PyTorch", "Grad-CAM", "OpenCV", "Streamlit"],
    liveUrl: "https://gopi-krishna-ai.github.io/AI-Manufacturing-GradCAM/",
    codeUrl: sectionFolder("AI-Manufacturing-GradCAM"),
    repoUrl: "https://github.com/gopi-krishna-ai/AI-Manufacturing-GradCAM",
  },
  {
    name: "Automated Weed Detection",
    folder: "Automated-Weed-Detection-YOLO",
    category: "cv",
    tag: "Precision Agriculture CV",
    blurb:
      "Real-time YOLOv8 detector distinguishing weeds from crops in field imagery to enable targeted herbicide spraying.",
    metric: "0.892 mAP@0.5",
    metricNote: "45+ FPS field inference",
    stack: ["YOLOv8", "PyTorch", "OpenCV", "Flask"],
    liveUrl: "https://gopi-krishna-ai.github.io/Automated-Weed-Detection-YOLO/",
    codeUrl: sectionFolder("Automated-Weed-Detection-YOLO"),
    repoUrl: "https://github.com/gopi-krishna-ai/Automated-Weed-Detection-YOLO",
  },
  {
    name: "AI Fake Job & Scam Detection",
    folder: "AI-Fake-Job-Detection",
    category: "nlp",
    tag: "NLP & Trust AI",
    blurb:
      "Flags fraudulent job listings with LIME text explanations plus Indian scam pattern checks (registration fees, UPI/WhatsApp traps).",
    metric: "92.3% acc",
    metricNote: "EMSCAD 17.8K postings + LIME",
    stack: ["Random Forest", "XGBoost", "LIME", "TF-IDF"],
    liveUrl: "https://gopi-krishna-ai.github.io/AI-Fake-Job-Detection/",
    codeUrl: sectionFolder("AI-Fake-Job-Detection"),
    repoUrl: "https://github.com/gopi-krishna-ai/AI-Fake-Job-Detection",
  },
  {
    name: "StudyMind AI Notes & PDF",
    folder: "StudyMind-AI-Learning-Intelligence",
    category: "nlp",
    tag: "PDF Q&A & Flashcards",
    blurb:
      "Processes lecture notes and multi-page PDFs for semantic question answering, topic grouping, and automated revision flashcards.",
    metric: "EM 69.0 / F1 77.9",
    metricNote: "DistilBERT + Sentence-Transformers",
    stack: ["DistilBERT", "Sentence-Transformers", "PyMuPDF", "Flask"],
    liveUrl: "https://gopi-krishna-ai.github.io/StudyMind-AI-Learning-Intelligence/",
    codeUrl: sectionFolder("StudyMind-AI-Learning-Intelligence"),
    repoUrl: "https://github.com/gopi-krishna-ai/StudyMind-AI-Learning-Intelligence",
  },
  {
    name: "ResQAI Disaster Relief",
    folder: "ResQAI-Disaster-Management",
    category: "nlp",
    tag: "Emergency Triage & Mapping",
    blurb:
      "Prioritizes incoming disaster incident reports by urgency while coordinating shelter capacities and geospatial rescue dispatch.",
    metric: "F1 0.780",
    metricNote: "SVM beat 3 classifiers · 10 test suites",
    stack: ["scikit-learn", "TF-IDF", "Flask", "Mapping"],
    liveUrl: "https://gopi-krishna-ai.github.io/ResQAI-Disaster-Management/",
    codeUrl: sectionFolder("ResQAI-Disaster-Management"),
    repoUrl: "https://github.com/gopi-krishna-ai/ResQAI-Disaster-Management",
  },
  {
    name: "RentMate Rental Marketplace",
    folder: "RentMate-AI-Rental-Marketplace",
    category: "ml",
    tag: "Regression & Recommendations",
    blurb:
      "Predicts monthly rent across six Indian cities from BHK, area, floor, and furnishing while recommending comparable listings.",
    metric: "R² 0.715",
    metricNote: "±₹3,570/month typical error",
    stack: ["Gradient Boosting", "scikit-learn", "Flask", "Pandas"],
    liveUrl: "https://gopi-krishna-ai.github.io/section-a-projects/demos/RentMate-AI-Rental-Marketplace/",
    codeUrl: sectionFolder("RentMate-AI-Rental-Marketplace"),
    repoUrl: PROFILE.sectionARepo,
  },
  {
    name: "CloudCost AI",
    folder: "CloudCost-AI",
    category: "ml",
    tag: "Predictive FinOps",
    blurb:
      "Identifies idle cloud compute hours, flags spend anomalies, and generates rightsizing recommendations across workloads.",
    metric: "99% precision",
    metricNote: "Up to 34% simulated compute savings",
    stack: ["Random Forest", "XGBoost", "Plotly", "Flask"],
    liveUrl: "https://gopi-krishna-ai.github.io/CloudCost-AI/",
    codeUrl: sectionFolder("CloudCost-AI"),
    repoUrl: "https://github.com/gopi-krishna-ai/CloudCost-AI",
  },
  {
    name: "AI Fake Review Detection",
    folder: "AI-Fake-Review-Detection",
    category: "nlp",
    tag: "NLP & Trust AI",
    blurb:
      "Detects fabricated consumer reviews and astroturfing signals using syntactic text features and sentiment extremity scoring.",
    metric: "89.1% acc",
    metricNote: "Authentic vs bot classification",
    stack: ["Python", "Flask", "NLP", "scikit-learn"],
    liveUrl: "https://gopi-krishna-ai.github.io/AI-Fake-Review-Detection/",
    codeUrl: sectionFolder("AI-Fake-Review-Detection"),
    repoUrl: "https://github.com/gopi-krishna-ai/AI-Fake-Review-Detection",
  },
  {
    name: "QR Code Scam Detection",
    folder: "QRCode-Scam-Detection",
    category: "security",
    tag: "Quishing CV & URL Forensics",
    blurb:
      "Decodes QR images, inspects URL redirection behavior, and scores malicious links before a user opens them.",
    metric: "Sub-second scan",
    metricNote: "CV decode + URL classifier",
    stack: ["OpenCV", "scikit-learn", "Flask", "Python"],
    liveUrl: "https://gopi-krishna-ai.github.io/QRCode-Scam-Detection/",
    codeUrl: sectionFolder("QRCode-Scam-Detection"),
    repoUrl: "https://github.com/gopi-krishna-ai/QRCode-Scam-Detection",
  },
  {
    name: "CyberVault Defense Cockpit",
    folder: "CyberVault-Defensive-Security",
    category: "security",
    tag: "Integrity & Port Audit",
    blurb:
      "Defensive security console featuring SHA-256 file integrity verification, concurrent port scanning, and threat incident tracking.",
    metric: "<1ms hash check",
    metricNote: "TypeScript UI + Python backend",
    stack: ["TypeScript", "React", "Python", "SHA-256"],
    liveUrl: "https://gopi-krishna-ai.github.io/CyberVault-Defensive-Security/",
    codeUrl: sectionFolder("CyberVault-Defensive-Security"),
    repoUrl: "https://github.com/gopi-krishna-ai/CyberVault-Defensive-Security",
  },
  {
    name: "Smart Traffic Flow Control",
    folder: "Smart-Traffic-Control-System",
    category: "cv",
    tag: "Smart Cities & CV",
    blurb:
      "Four-way intersection traffic signal controller estimating lane density with vehicle detection to cut idle wait time.",
    metric: "-28% wait time",
    metricNote: "Dynamic green-light density timing",
    stack: ["Python", "Flask", "SQLite", "Computer Vision"],
    liveUrl: "https://gopi-krishna-ai.github.io/Smart-Traffic-Control-System/",
    codeUrl: sectionFolder("Smart-Traffic-Control-System"),
    repoUrl: "https://github.com/gopi-krishna-ai/Smart-Traffic-Control-System",
  },
  {
    name: "Wild Animal Alert Network",
    folder: "Wild-Animal-Alert-Network",
    category: "cv",
    tag: "Conservation Edge CV",
    blurb:
      "Detects 15+ wildlife species near forest-fringe farmland with Ultralytics YOLO and dispatches early-warning SMS alerts.",
    metric: "15+ species",
    metricNote: "YOLOv8 edge alert pipeline",
    stack: ["Ultralytics YOLO", "Flask", "OpenCV", "Python"],
    liveUrl: "https://gopi-krishna-ai.github.io/Wild-Animal-Alert-Network/",
    codeUrl: sectionFolder("Wild-Animal-Alert-Network"),
    repoUrl: "https://github.com/gopi-krishna-ai/Wild-Animal-Alert-Network",
  },
  {
    name: "Citizen AI Smart Governance",
    folder: "Citizen-AI-Smart-Governance",
    category: "cv",
    tag: "Civic Tech & OCR",
    blurb:
      "Digital grievance portal allowing citizens to file photo-backed civic issues with automated OCR extraction and department routing.",
    metric: "-60% triage latency",
    metricNote: "Automated NLP + OCR routing",
    stack: ["Python", "OCR", "NLP", "SQLite"],
    liveUrl: "https://gopi-krishna-ai.github.io/Citizen-AI-Smart-Governance/",
    codeUrl: sectionFolder("Citizen-AI-Smart-Governance"),
    repoUrl: "https://github.com/gopi-krishna-ai/Citizen-AI-Smart-Governance",
  },
  {
    name: "SmartCart AI Recommendation",
    folder: "SmartCart-AI-Recommendation",
    category: "ml",
    tag: "Retail Recommender",
    blurb:
      "E-commerce storefront pairing collaborative filtering and sequential browsing recommendations with admin inventory controls.",
    metric: "Hybrid CF",
    metricNote: "Collaborative + sequence prediction",
    stack: ["Python", "Flask", "SQLAlchemy", "scikit-learn"],
    liveUrl: "https://gopi-krishna-ai.github.io/SmartCart-AI-Recommendation/",
    codeUrl: sectionFolder("SmartCart-AI-Recommendation"),
    repoUrl: "https://github.com/gopi-krishna-ai/SmartCart-AI-Recommendation",
  },
  {
    name: "StudyAI Smart Study Planner",
    folder: "AI-Assisted-Smart-Study-Planner",
    category: "web",
    tag: "Full Stack & EdTech",
    blurb:
      "Adaptive revision scheduler predicting exam readiness from student study patterns and prioritizing high-impact topics.",
    metric: "83% accuracy",
    metricNote: "30,641 student records",
    stack: ["React", "TypeScript", "Tailwind CSS", "Random Forest"],
    liveUrl: "https://gopi-krishna-ai.github.io/AI-Assisted-Smart-Study-Planner/",
    codeUrl: sectionFolder("AI-Assisted-Smart-Study-Planner"),
    repoUrl: "https://github.com/gopi-krishna-ai/AI-Assisted-Smart-Study-Planner",
  },
  {
    name: "AI Aptitude Mastery Coach",
    folder: "CSE-Aptitude-Test-Practice-Hub",
    category: "web",
    tag: "Placement EdTech",
    blurb:
      "Timed CS placement hub across Quant, Logical, Verbal, DI, Abstract, and Technical tracks with weakness diagnostics.",
    metric: "1,200+ questions",
    metricNote: "6 placement tracks + SQLite DB",
    stack: ["TypeScript", "React", "Python", "SQLite"],
    liveUrl: "https://gopi-krishna-ai.github.io/CSE-Aptitude-Test-Practice-Hub/",
    codeUrl: sectionFolder("CSE-Aptitude-Test-Practice-Hub"),
    repoUrl: "https://github.com/gopi-krishna-ai/CSE-Aptitude-Test-Practice-Hub",
  },
  {
    name: "Green Gen AI Sustainable Retail",
    folder: "Green-Gen-AI-Sustainable-Ecommerce",
    category: "web",
    tag: "Green Tech & E-Commerce",
    blurb:
      "Sustainable shopping web app estimating lifecycle carbon footprints across 500+ retail products.",
    metric: "500+ items",
    metricNote: "Carbon footprint scoring",
    stack: ["Python", "Flask", "SQLite", "HTML/CSS"],
    liveUrl:
      "https://gopi-krishna-ai.github.io/section-a-projects/demos/Green-Gen-AI-Sustainable-Ecommerce/",
    codeUrl: sectionFolder("Green-Gen-AI-Sustainable-Ecommerce"),
    repoUrl: PROFILE.sectionARepo,
  },
  {
    name: "Python DSA Mastery Coach",
    folder: "Python-DSA-Mastery-Platform",
    category: "web",
    tag: "Interactive Coding EdTech",
    blurb:
      "Structured practice platform organizing 100+ DSA patterns from two-pointers and sliding windows to graph dynamic programming.",
    metric: "100+ patterns",
    metricNote: "SQLite problem bank + test suite",
    stack: ["Python", "JavaScript", "SQLite", "pytest"],
    liveUrl:
      "https://gopi-krishna-ai.github.io/section-a-projects/demos/Python-DSA-Mastery-Platform/",
    codeUrl: sectionFolder("Python-DSA-Mastery-Platform"),
    repoUrl: PROFILE.sectionARepo,
  },
];

export const FIELD_NOTES = [
  {
    title: "The phishing detector that feared google.com",
    before: "95.5% F1 (leaked)",
    after: "88.1% F1 (real)",
    body: "My phishing model hit 95.5% F1 on the split, then flagged google.com as 96.5% malicious. In the raw CSV, 91.7% of safe URLs were stored without http:// while 66.9% of malicious ones kept it—the tree memorized spreadsheet formatting instead of phishing cues. Cleaning the URL-scheme leak dropped F1 to 90.3%, and pruning the Random Forest from 262 MB down to 51 MB so anyone could clone and run it cost 2.2 more points. I stand behind 88.1%.",
  },
  {
    title: "Throwing out a synthetic dataset",
    before: "0.014 correlation",
    after: "R² 0.588 on Cricsheet",
    body: "On a cricket analytics build, past and future player scores showed a 0.014 correlation—the supplied file was randomly generated. Checking signal before training saved days of tuning noise, and rebuilding on real ball-by-ball Cricsheet IPL data gave an honest R² 0.588.",
  },
  {
    title: "Proving RAG grounding instead of guessing",
    before: "Assumed retrieval",
    after: "21/21 valid citations",
    body: "For both ContractGuard and local RAG tools, I test grounding explicitly: plant an out-of-corpus clause or fact, verify it appears when retrieval is active and vanishes when retrieval is turned off, and cap post-generation confidence when citations fail.",
  },
  {
    title: "Dropping a feature that made accuracy worse",
    before: "R² 0.624 (with encoding)",
    after: "R² 0.715 (removed)",
    body: "In RentMate, locality target-encoding looked promising on paper but overfit sparse neighborhoods and dragged held-out R² from 0.702 down to 0.624. Measuring on the same split made deleting it an easy call.",
  },
];

export const EXPERIENCE = [
  {
    company: "Pantech Solutions",
    role: "Project Engineer Intern",
    period: "Feb 2026 – Present",
    location: "Bengaluru, India",
    highlights: [
      "Built and shipped 20+ applied Python, Machine Learning, Computer Vision, and full-stack projects with Flask, Django, and FastAPI.",
      "Handled data cleaning, baseline model comparisons, SQL schemas, and REST API integration across NLP, CV, and analytics builds.",
      "Mentored and debugged alongside students daily—helping trace broken pipelines, fix model leaks, and write clean documentation.",
    ],
  },
  {
    company: "Parvam",
    role: "Web Development Intern",
    period: "Nov 2022 – Jan 2023",
    location: "Bengaluru, India",
    highlights: [
      "Built responsive interfaces in HTML5, CSS3, and JavaScript, partnering with the team on reusable UI components.",
    ],
  },
];

export const EDUCATION_AND_CREDENTIALS = {
  school: "R R Institute of Technology",
  degree: "B.Tech in Electronics and Communication Engineering",
  period: "2021 – 2025",
  location: "Bengaluru, India",
  cgpa: "6.4 / 10",
  achievements: [
    {
      label: "HackerRank Software Engineer Certificate",
      url: "https://www.hackerrank.com/certificates/04ca97b7875d",
    },
    {
      label: "Active Python & DSA solver on LeetCode and GeeksforGeeks",
      url: null,
    },
    {
      label: "22 live web & ML demos published in Section A on GitHub Pages",
      url: "https://gopi-krishna-ai.github.io/section-a-projects/",
    },
  ],
};

export const SKILLS = [
  {
    group: "Languages & Core",
    items: ["Python", "TypeScript", "JavaScript (ES6+)", "SQL", "HTML5 / CSS3", "Git & GitHub"],
  },
  {
    group: "AI, LLMs & Agents",
    items: ["LangGraph", "LangChain", "Hybrid RAG", "Gemini API", "Anthropic & OpenAI APIs", "Transformers"],
  },
  {
    group: "ML & Computer Vision",
    items: ["PyTorch", "scikit-learn", "XGBoost", "YOLOv8", "OpenCV", "Pandas & NumPy"],
  },
  {
    group: "Full Stack & Infra",
    items: ["Next.js 15", "React", "FastAPI", "Flask & Django", "PostgreSQL (pgvector)", "Docker & pytest"],
  },
];
