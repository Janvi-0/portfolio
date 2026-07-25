import type { SkillCategory, Project, ResearchExperience, Achievement, Leadership } from '../types';

export const PERSONAL_INFO = {
  name: "Janvi",
  rollNo: "123103063",
  roleTitle: "Software Engineer | AI & Full Stack Developer",
  tagline: "Building Multimodal AI Applications, Intelligent RAG Pipelines & High-Performance Web Systems",
  institution: "National Institute of Technology, Kurukshetra",
  degree: "B.Tech in Information Technology",
  graduationYear: "2027",
  batchPeriod: "2023 – 2027",
  cgpa: "7.7353",
  class12Percentage: "91.8%",
  class10Percentage: "100%",
  email: "janvikhandelwal1103@gmail.com",
  collegeEmail: "123103063@nitkkr.ac.in",
  phone: "+91-8708540040",
  github: "https://github.com/Janvi-0",
  linkedin: "https://www.linkedin.com/in/janvikhandelwal1103",
  leetcode: "https://leetcode.com/Janvi-0",
  location: "Kurukshetra, Haryana, India",
  currentlyLearning: "Advanced Distributed RAG Pipelines, Docker Microservices, and Large Language Model Fine-tuning",
  bio: "Information Technology undergraduate at NIT Kurukshetra with a strong foundation in Data Structures & Algorithms, Full Stack Engineering, and Multimodal AI systems. Experienced in building Gemini Vision RAG architectures, machine learning churn analytics, and production-ready React web platforms.",
  careerObjective: "Driven software engineer seeking full-stack & AI engineering roles at top product companies. Focused on solving complex computational problems, designing scalable system architectures, and delivering impactful software products."
};

export const RESEARCH_EXPERIENCE: ResearchExperience = {
  id: "dental-gpt",
  title: "DentalGPT — Multimodal AI Assistant",
  supervisor: "Dr. Sweeti Sah",
  period: "May 2026 – Present",
  role: "Lead Student AI Researcher",
  githubUrl: "https://github.com/Janvi-0",
  description: "An AI-powered multimodal dental assistant using Retrieval-Augmented Generation (RAG) and Gemini Vision for automated dental X-ray analysis and context-aware medical Q&A.",
  highlights: [
    "Integrated Gemini 1.5 Vision API for clinical image assessment and dental X-ray anomaly detection",
    "Engineered semantic vector database using LangChain, FAISS, and Sentence-Transformer embeddings for context-aware responses",
    "Combined multimodal vision analysis with conversational AI to answer follow-up queries using retrieved dental literature"
  ],
  techStack: ["Gemini Vision API", "LangChain", "FAISS", "Sentence-Transformers", "RAG Architecture", "Python", "React"]
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    description: "Core languages for algorithmic design & system engineering",
    categoryKey: "languages",
    skills: [
      { name: "C++", level: "Advanced", badgeColor: "from-red-600 to-amber-500" },
      { name: "Python", level: "Advanced", badgeColor: "from-yellow-400 to-amber-600" },
      { name: "Java", level: "Intermediate", badgeColor: "from-amber-600 to-yellow-500" },
      { name: "JavaScript", level: "Advanced", badgeColor: "from-yellow-300 to-amber-500" },
      { name: "TypeScript", level: "Intermediate", badgeColor: "from-amber-500 to-red-600" }
    ]
  },
  {
    title: "Frontend Engineering",
    description: "Modern, dynamic, and responsive web user interfaces",
    categoryKey: "frontend",
    skills: [
      { name: "React.js", level: "Advanced", badgeColor: "from-cyan-400 to-blue-500" },
      { name: "HTML5", level: "Advanced", badgeColor: "from-orange-500 to-red-500" },
      { name: "CSS3", level: "Advanced", badgeColor: "from-blue-400 to-cyan-400" },
      { name: "Tailwind CSS", level: "Advanced", badgeColor: "from-teal-400 to-cyan-500" },
      { name: "Bootstrap", level: "Intermediate", badgeColor: "from-purple-500 to-indigo-500" }
    ]
  },
  {
    title: "Backend Development",
    description: "Server logic, RESTful APIs, and user authentication systems",
    categoryKey: "backend",
    skills: [
      { name: "Node.js", level: "Advanced", badgeColor: "from-green-500 to-emerald-600" },
      { name: "Express.js", level: "Advanced", badgeColor: "from-slate-400 to-slate-200" },
      { name: "REST APIs", level: "Advanced", badgeColor: "from-amber-500 to-red-500" }
    ]
  },
  {
    title: "AI & Machine Learning",
    description: "Multimodal LLMs, RAG, vector stores, and predictive models",
    categoryKey: "aiml",
    skills: [
      { name: "LangChain", level: "Advanced", badgeColor: "from-purple-500 to-indigo-500" },
      { name: "RAG Architecture", level: "Advanced", badgeColor: "from-amber-500 to-red-600" },
      { name: "FAISS Vector DB", level: "Advanced", badgeColor: "from-pink-500 to-rose-500" },
      { name: "Sentence-Transformers", level: "Intermediate", badgeColor: "from-cyan-400 to-blue-500" },
      { name: "Gemini Vision", level: "Advanced", badgeColor: "from-blue-400 to-purple-500" },
      { name: "Scikit-learn", level: "Advanced", badgeColor: "from-orange-400 to-amber-500" },
      { name: "Pandas & NumPy", level: "Advanced", badgeColor: "from-blue-500 to-indigo-500" }
    ]
  },
  {
    title: "Databases & ORM",
    description: "Relational data management and object-relational mapping",
    categoryKey: "database",
    skills: [
      { name: "MySQL", level: "Advanced", badgeColor: "from-blue-600 to-cyan-500" },
      { name: "PostgreSQL", level: "Intermediate", badgeColor: "from-indigo-600 to-blue-600" },
      { name: "Prisma ORM", level: "Intermediate", badgeColor: "from-slate-300 to-slate-100" }
    ]
  },
  {
    title: "Developer Tools",
    description: "Version control, IDEs, and notebook environments",
    categoryKey: "tools",
    skills: [
      { name: "Git & GitHub", level: "Advanced", badgeColor: "from-slate-400 to-slate-200" },
      { name: "VS Code", level: "Advanced", badgeColor: "from-blue-500 to-cyan-400" },
      { name: "Jupyter Notebook", level: "Advanced", badgeColor: "from-orange-500 to-amber-400" },
      { name: "Google Colab", level: "Advanced", badgeColor: "from-yellow-500 to-orange-500" }
    ]
  },
  {
    title: "Core CS Subjects",
    description: "Fundamental computer science pillars & theory",
    categoryKey: "cs",
    skills: [
      { name: "Data Structures & Algorithms", level: "Advanced", badgeColor: "from-red-600 to-amber-500" },
      { name: "DBMS", level: "Advanced", badgeColor: "from-blue-400 to-cyan-400" },
      { name: "Operating Systems", level: "Intermediate", badgeColor: "from-slate-300 to-slate-400" },
      { name: "Computer Networks", level: "Intermediate", badgeColor: "from-emerald-400 to-teal-500" },
      { name: "Object-Oriented Programming (OOPs)", level: "Advanced", badgeColor: "from-purple-400 to-indigo-500" },
      { name: "Information Security", level: "Intermediate", badgeColor: "from-amber-400 to-red-500" }
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "ai-website-builder",
    title: "AI Website Builder",
    tagline: "Full-stack AI platform generating responsive websites from natural language prompts",
    description: "An end-to-end web application featuring a live visual editor for real-time layout, styling, and responsiveness customization. Converts prompts into production-ready website code.",
    highlights: [
      "Built full-stack web application powered by OpenAI API & Node.js REST services",
      "Integrated secure user authentication, database resource management via Prisma & PostgreSQL",
      "Engineered real-time visual canvas editor for drag-and-drop & live prompt customization"
    ],
    techStack: ["React.js", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "Prisma", "OpenAI API", "Tailwind CSS"],
    githubUrl: "https://github.com/Janvi-0/AI-Website-Builder",
    liveUrl: "https://github.com/Janvi-0",
    featured: true,
    category: "Full Stack",
    imageUrl: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
    period: "Dec 2025 – Jan 2026"
  },
  {
    id: "customer-churn-prediction",
    title: "Customer Churn Prediction & Analysis",
    tagline: "End-to-end Machine Learning pipeline predicting customer churn with 92%+ ROC-AUC",
    description: "Comprehensive data science workflow utilizing exploratory data analysis (EDA), feature engineering, and ensemble ML models to forecast attrition and identify retention drivers.",
    highlights: [
      "Engineered predictive pipeline comparing Logistic Regression, Random Forest, and XGBoost models",
      "Achieved ROC-AUC score of 0.85+ and 80%+ precision for customer churn forecasting",
      "Identified critical churn factors (contract type, monthly charges, tenure) for retention strategies"
    ],
    techStack: ["Python", "Pandas", "NumPy", "Scikit-learn", "XGBoost", "Random Forest", "Matplotlib"],
    githubUrl: "https://github.com/Janvi-0/customer-churn-prediction-analysis",
    liveUrl: "https://github.com/Janvi-0",
    featured: true,
    category: "Data Science",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    period: "May 2025 – Jun 2025"
  },
  {
    id: "add-new-project-card",
    title: "Add New Project",
    tagline: "Easily extendable project data structure",
    description: "Want to showcase a new project? Simply edit the single portfolioData.ts file to add repository links, tech tags, and live demos.",
    highlights: [
      "Modular data-driven architecture",
      "Supports instant hot reloading",
      "Clean TypeScript interface"
    ],
    techStack: ["React", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/Janvi-0",
    featured: false,
    category: "Full Stack",
    imageUrl: "",
    isAddCard: true
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "ach-1",
    title: "400+ DSA Problems Solved",
    metric: "400+ Solved",
    description: "Mastered algorithmic problem-solving across LeetCode covering Arrays, Linked Lists, Trees, Graphs, Dynamic Programming, and Binary Search.",
    badge: "LeetCode Specialist",
    iconName: "Code2"
  },
  {
    id: "ach-2",
    title: "District Topper & AIR 16",
    metric: "AIR 16",
    description: "Ranked AIR 16 in the National Round of National Analytical & Aptitude Test, achieving District Topper distinction.",
    badge: "National Rank 16",
    iconName: "Trophy"
  },
  {
    id: "ach-3",
    title: "NTSE Stage-I Scholar",
    metric: "Scholarship Winner",
    description: "Qualified NTSE Stage-I and awarded prestigious merit scholarship of INR 24,000 for academic excellence.",
    badge: "Scholar Winner",
    iconName: "Award"
  },
  {
    id: "ach-4",
    title: "Smart India Hackathon 2025",
    metric: "Institute Qualifier",
    description: "Selected in the NIT Kurukshetra institute-level round as part of the official team for SIH 2025.",
    badge: "SIH 2025 Team",
    iconName: "Flame"
  }
];

export const LEADERSHIP_ITEMS: Leadership[] = [
  {
    id: "lead-1",
    role: "Oratory Head",
    organization: "HLAD Club, NIT Kurukshetra",
    period: "2024 – Present",
    highlight: "Anchored cultural events & led stage coordination",
    description: [
      "Anchored multiple institute cultural events and led stage coordination teams, ensuring seamless event execution and high audience engagement.",
      "Mentored junior club members in public speaking, event hosting, and stage management."
    ]
  },
  {
    id: "lead-2",
    role: "Media Coordinator",
    organization: "HLAD Club, NIT Kurukshetra",
    period: "2023 – 2024",
    highlight: "Managed social media content & event promotion",
    description: [
      "Managed official club social media handles, content creation, and digital outreach for major campus activities.",
      "Authored post-event press reports and promotional campaigns increasing club engagement by 40%."
    ]
  }
];
