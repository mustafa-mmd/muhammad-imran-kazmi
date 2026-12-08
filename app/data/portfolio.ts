export interface StatItem {
  value: string;
  numericValue?: number;
  suffix?: string;
  label: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  isPresent: boolean;
  bullets: string[];
}

export type TalkRole = "Trainer" | "Speaker" | "Judge" | "Guest of Honour";

export interface TalkItem {
  role: TalkRole;
  title: string;
  venue: string;
  date: string;
  note?: string;
  is2026: boolean;
}

export interface EducationItem {
  degree: string;
  institution: string;
  yearOrStatus: string;
  detail: string;
  inProgress?: boolean;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  detail?: string;
}

export interface SkillGroup {
  number: string;
  category: string;
  items: string[];
  span?: "wide" | "normal";
}

export interface AwardItem {
  title: string;
  context: string;
  highlight?: string;
}

export interface NavItem {
  id: string;
  label: string;
}

export const portfolioData = {
  identity: {
    name: "Muhammad Imran Kazmi",
    monogram: "MIK",
    headline:
      "Agentic AI Engineer | PhD Scholar (Generative AI) | AI/ML Researcher & Educator",
    rotatingRoles: [
      "Agentic AI Engineer",
      "PhD Scholar in Generative AI",
      "AI/ML Researcher",
      "Educator and Speaker",
    ],
    location: "Islamabad, Pakistan",
    email: "muhammad.imran1@iqraisb.edu.pk",
    phones: [
      { display: "+92-308-7859710", href: "tel:+923087859710" },
      { display: "+92-340-1750376", href: "tel:+923401750376" },
    ],
    linkedin: "https://www.linkedin.com/in/m-imran-kazmi-07a285343",
    photo: {
      src: "/pic.jpeg",
      alt: "Muhammad Imran Kazmi — Agentic AI Engineer and AI/ML Researcher",
    },
    heroChips: ["Agentic AI", "n8n Automation", "Generative AI", "PyTorch"],
  },

  navItems: [
    { id: "about", label: "About" },
    { id: "expertise", label: "Expertise" },
    { id: "experience", label: "Experience" },
    { id: "research", label: "Research" },
    { id: "talks", label: "Talks" },
    { id: "education", label: "Education" },
    { id: "awards", label: "Awards" },
    { id: "contact", label: "Contact" },
  ] satisfies NavItem[],

  marqueeKeywords: [
    "Agentic AI",
    "n8n Workflows",
    "RAG Pipelines",
    "LLM Orchestration",
    "PyTorch",
    "TensorFlow",
    "Keras",
    "OpenCV",
    "Scikit-learn",
    "Healthcare Informatics",
    "Deep Learning",
    "Computer Vision",
    "Prompt Engineering",
    "Reinforcement Learning",
  ],

  summary:
    "AI/ML professional and Agentic AI Engineer with a strong academic foundation (PhD scholar in Generative AI, MS and MSc in Computer Science) combined with hands-on industry experience building autonomous AI agents and intelligent automation workflows. Over 8 years of experience teaching, mentoring, and conducting research in Artificial Intelligence, Deep Learning, and Machine Learning, now applying that expertise to design and deploy production-grade agentic AI systems, LLM-powered automations, and healthcare-focused AI solutions. Active workshop trainer, invited speaker, and hackathon judge who combines strong research rigor with practical software engineering to deliver innovative, real-world AI applications.",

  stats: [
    {
      value: "8+",
      numericValue: 8,
      suffix: "+",
      label: "Years teaching, mentoring and research",
    },
    {
      value: "6",
      numericValue: 6,
      suffix: "",
      label: "Workshops, talks and judging engagements",
    },
    {
      value: "3x",
      numericValue: 3,
      suffix: "x",
      label: "Best Teacher of the Year (2018, 2020, 2022)",
    },
    {
      value: "PhD",
      label: "Generative AI, in progress",
    },
  ] satisfies StatItem[],

  skills: [
    {
      number: "01",
      category: "Agentic AI and Automation",
      items: [
        "Agent orchestration",
        "Workflow automation (n8n)",
        "RAG pipelines",
        "Prompt engineering",
        "LLM integration",
      ],
      span: "wide",
    },
    {
      number: "02",
      category: "Frameworks and Libraries",
      items: ["TensorFlow", "Keras", "PyTorch", "OpenCV", "Scikit-learn"],
      span: "wide",
    },
    {
      number: "03",
      category: "Programming",
      items: ["Python", "C++", "MATLAB"],
      span: "normal",
    },
    {
      number: "04",
      category: "Tools and Platforms",
      items: [
        "Jupyter Notebook",
        "Google Colab",
        "Git",
        "n8n",
        "Voxico",
        "Lovable",
      ],
      span: "normal",
    },
    {
      number: "05",
      category: "Databases",
      items: ["MySQL", "Oracle"],
      span: "normal",
    },
    {
      number: "06",
      category: "Professional",
      items: [
        "Research mentorship",
        "Curriculum development",
        "Academic leadership",
      ],
      span: "normal",
    },
    {
      number: "07",
      category: "Languages",
      items: ["English", "Urdu"],
      span: "normal",
    },
  ] satisfies SkillGroup[],

  experience: [
    {
      role: "Senior Lecturer (Computing and Technology)",
      organization: "IQRA University, Islamabad (H-9 Campus)",
      period: "Present",
      isPresent: true,
      bullets: [
        "Deliver undergraduate and graduate courses in Computer Science with a focus on AI, Machine Learning, and Software Engineering.",
        "Mentor final-year projects related to Artificial Intelligence and Deep Learning.",
        "Engaged in departmental research and curriculum development.",
      ],
    },
    {
      role: "Trainer (AI)",
      organization: "Atomcamp",
      period: "Present",
      isPresent: true,
      bullets: [
        "Train and mentor learners in Artificial Intelligence, Machine Learning, and Agentic AI through hands-on, project-based sessions.",
        "Design and deliver AI curriculum, practical labs, and real-world use cases aligned with industry needs.",
      ],
    },
    {
      role: "Agentic AI Engineer",
      organization: "Tech 7 Group, Lahore, Pakistan (Remote)",
      period: "Present (6 months)",
      isPresent: true,
      bullets: [
        "Design, build, and deploy autonomous AI agents and multi-step agentic workflows using LLM orchestration frameworks and tool-calling pipelines.",
        "Automate business processes end-to-end using n8n, integrating AI agents with third-party APIs, databases, and internal tools.",
        "Develop and fine-tune prompt strategies, retrieval-augmented generation (RAG) pipelines, and memory systems to improve agent reliability and accuracy.",
        "Collaborate with cross-functional, distributed teams in a fully remote environment to translate business requirements into scalable AI solutions.",
        "Test, monitor, and optimize deployed agents for performance, cost-efficiency, and robustness in production.",
      ],
    },
    {
      role: "Senior Lecturer",
      organization: "Superior University",
      period: "6 years",
      isPresent: false,
      bullets: [
        "Delivered undergraduate and graduate courses in Computer Science with a focus on AI, Machine Learning, and Software Engineering.",
        "Mentored final-year projects related to Artificial Intelligence and Deep Learning.",
        "Engaged in departmental research and curriculum development.",
      ],
    },
    {
      role: "Visiting Lecturer",
      organization: "Riphah International University, Islamabad",
      period: "2 years",
      isPresent: false,
      bullets: [
        "Taught core Computer Science subjects including Artificial Intelligence, Data Structures, and Algorithms.",
        "Supervised student research projects at undergraduate and graduate levels.",
      ],
    },
  ] satisfies ExperienceItem[],

  research: {
    interests: [
      "Artificial Intelligence",
      "Agentic AI Systems",
      "Deep Learning",
      "Computer Vision",
      "Natural Language Processing",
      "Machine Learning Algorithms",
      "Reinforcement Learning",
    ],
    focus:
      "Integrating AI, especially Deep Learning, into Healthcare Informatics. Current papers explore predictive analytics, medical image processing, and intelligent diagnostic systems—with a core focus on early disease detection, patient risk assessment, and personalized healthcare recommendations using large-scale healthcare datasets to improve clinical decision-making, elevate patient outcomes, and contribute to AI-driven smart healthcare systems.",
  },

  talks: [
    {
      role: "Guest of Honour",
      title: "Women AI Business Leadership Summit and Awards 2026",
      venue: "Founders of Pakistan",
      date: "7 Nov 2026",
      note: "Invited Guest of Honour",
      is2026: true,
    },
    {
      role: "Judge",
      title: "National Final, Alibaba Cloud AI Hackathon Pakistan 2026",
      venue: "National Final",
      date: "24 Oct 2026",
      is2026: true,
    },
    {
      role: "Trainer",
      title: "Agentic AI Unleashed: Automate. Generate. Transform.",
      venue: "AiCoP Conference 2.0, IQRA University H-9 Campus",
      date: "21 Sep 2026",
      note: "Hands-on Workshop",
      is2026: true,
    },
    {
      role: "Trainer",
      title: "Online AI Agents Workshop",
      venue: "Freedomtech Solutions, UK",
      date: "16 Oct 2025",
      note: "Letter of Appreciation",
      is2026: false,
    },
    {
      role: "Speaker",
      title:
        "Training Seminar on Machine Learning, Data Science and AI with Statistics",
      venue: "PCIT, Punjab Group of Colleges",
      date: "7 Jul 2025",
      is2026: false,
    },
    {
      role: "Speaker",
      title: "Computer Science Inspiration Session",
      venue: "Superior Executive Development Program",
      date: "2024",
      is2026: false,
    },
  ] satisfies TalkItem[],

  education: [
    {
      degree: "PhD Scholar (Gen. AI)",
      institution: "IQRA University H-9, Islamabad",
      yearOrStatus: "In progress",
      detail: "CGPA 3.40",
      inProgress: true,
    },
    {
      degree: "MS Computer Science",
      institution: "Riphah International University, Islamabad",
      yearOrStatus: "2020",
      detail: "1st Division (CGPA 3.58)",
    },
    {
      degree: "MSc Computer Science",
      institution: "University of Agriculture, Faisalabad",
      yearOrStatus: "2017",
      detail: "1st Division (CGPA 3.26)",
    },
    {
      degree: "B.Sc.",
      institution: "Government College University, Faisalabad (GCUF)",
      yearOrStatus: "2015",
      detail: "1st Division",
    },
    {
      degree: "Intermediate (ICS)",
      institution: "BISE Sargodha",
      yearOrStatus: "2013",
      detail: "1st Division",
    },
    {
      degree: "SSC",
      institution: "BISE Faisalabad",
      yearOrStatus: "2009",
      detail: "1st Division",
    },
  ] satisfies EducationItem[],

  certifications: [
    {
      title: "Agentic AI & Automation Expert (n8n Curriculum Approved)",
      issuer: "Tech 7 Academy",
      year: "2026",
      detail: "Certificate ID 33781",
    },
    {
      title: "Build with AI: From Concept to Functional App",
      issuer: "IEEE",
      year: "2026",
    },
    {
      title: "AiCoP Conference 2025",
      issuer: "IQRA University H-9",
      year: "2025",
      detail: "Certificate of Appreciation",
    },
    {
      title: "Machine Learning and Deep Learning (2 months)",
      issuer: "PNY Trainings",
      year: "2023",
    },
    {
      title: "Multidisciplinary Research Opportunities",
      issuer: "Superior University (ORIC)",
      year: "2023",
    },
    {
      title: "Power of Belief, 10-Days Training",
      issuer: "Superior University",
      year: "2023",
    },
  ] satisfies CertificationItem[],

  awards: [
    {
      title: "Best Teacher of the Year",
      context: "Superior University",
      highlight: "2018, 2020, 2022",
    },
    {
      title: "University Topper in MSCS",
      context: "Riphah International University, Islamabad",
    },
    {
      title: "HEC Scholarship Holder",
      context: "University of Agriculture, Faisalabad",
    },
    {
      title: "Merit-Based Scholarship Holder",
      context: "During MSc Computer Science",
    },
    {
      title: "Top Feedback Recipient",
      context: "Superior University",
      highlight: "2018, 2019",
    },
    {
      title: "Maximum Admissions Achievement in BSCS",
      context: "Academic Leadership Recognition",
      highlight: "2020",
    },
    {
      title: "Best Department Attendance Award",
      context: "95% attendance throughout the academic session",
    },
    {
      title: "Gold Medalist for Best Academic Performance",
      context: "TWPS",
    },
  ] satisfies AwardItem[],
} as const;
