/**
 * SOUMIK DALEI — PORTFOLIO DATA STORE
 * Grounded strictly in verified CV & professional profile details.
 */

export const portfolioData = {
  personal: {
    name: "Soumik Dalei",
    initials: "SD",
    title: "AI Associate Solutions Engineer | AI/ML Developer | Full-Stack Developer",
    tagline: "Currently at Dimension Digital Controllers Pvt. Ltd. (DDCPL), building AI-powered enterprise applications, RAG & LangGraph pipelines, and scalable full-stack systems.",
    status: {
      available: true,
      label: "AI Associate Solutions Engineer @ DDCPL",
      location: "Bhubaneshwar, Odisha, India",
      latency: "Direct Response"
    },
    contact: {
      email: "soumikdalei@gmail.com",
      phone: "+91 7735468218",
      github: "https://github.com/soumikdalei",
      linkedin: "https://linkedin.com/in/soumikdalei",
    },
    resume: {
      url: "/resume.pdf",
      fileName: "Soumik_Dalei_Resume.pdf",
      fileSize: "4.0 KB",
      updatedDate: "2026"
    }
  },

  about: {
    headline: "Building AI-powered enterprise applications, RAG & LLM workflows, and scalable full-stack software systems.",
    narrative: [
      "I am currently working as an AI Associate Solutions Engineer at Dimension Digital Controllers Pvt. Ltd. (DDCPL), where I build AI-powered enterprise applications—spanning Tender Intelligence & Sales CRM, RAG and LLM integrations, API development, workflow automation, and software testing, debugging, and security audits.",
      "Alongside my B.Tech in Computer Science & Engineering at ITER, SOA University (2022 – 2026, CGPA 8.19/10), my engineering focus centers on Generative AI, LangChain, LangGraph, Qdrant vector retrieval, TensorFlow/Keras computer vision, and full-stack React.js, Node.js, FastAPI, and Flask systems."
    ],
    philosophy: "Production enterprise AI. Clean API boundaries. Scalable full-stack engineering.",
    pillars: [
      {
        id: "01",
        title: "Enterprise AI & RAG Systems",
        description: "Designing Tender Intelligence, Sales CRM AI workflows, LangChain & LangGraph orchestration, and Qdrant vector retrieval pipelines."
      },
      {
        id: "02",
        title: "API & Workflow Automation",
        description: "Building modular REST APIs in FastAPI, Flask, and Node.js with Pydantic validation, JWT auth, n8n automation, and Docker."
      },
      {
        id: "03",
        title: "Deep Learning & Computer Vision",
        description: "CNN ensembles, EfficientNetB0 transfer learning, ELA & DWT-DCT-SVD image forensics, and Grad-CAM explainability."
      },
      {
        id: "04",
        title: "Security, Testing & Full-Stack UI",
        description: "Responsive React.js & Tailwind CSS interfaces backed by MongoDB/SQL indexing, rigorous debugging, and security audits."
      }
    ],
    metrics: [
      { label: "Current Role", value: "DDCPL" },
      { label: "B.Tech CSE CGPA", value: "8.19 / 10" },
      { label: "Food101 Test Accuracy", value: "76%" },
      { label: "MongoDB Query Speedup", value: "-25%" }
    ]
  },

  nexusDomains: [
    {
      id: 'genai',
      name: 'GenAI, LangGraph & RAG',
      code: 'N01_RAG',
      category: 'Enterprise AI',
      description: 'LangChain, LangGraph stateful workflows, RAG pipelines, Google Gemini integration, prompt engineering, and structured output parsing.',
      tech: ['LangChain', 'LangGraph', 'RAG', 'LLMs', 'Gemini AI', 'Prompt Engineering'],
      linkedProject: 'proj-sampatti',
      linkedProjectName: 'Ask Sampatti Chatbot',
      sla: 'Enterprise RAG'
    },
    {
      id: 'ai-core',
      name: 'ML & Computer Vision',
      code: 'N02_ML',
      category: 'Deep Learning',
      description: 'TensorFlow, Keras, Scikit-learn, CNN ensembles, EfficientNetB0 transfer learning, ELA, DWT-DCT-SVD, and Grad-CAM.',
      tech: ['TensorFlow', 'Keras', 'Scikit-learn', 'CNNs', 'EfficientNetB0', 'Grad-CAM', 'ELA'],
      linkedProject: 'proj-2',
      linkedProjectName: 'Fake Image Detection',
      sla: 'CASIA v2.0 & Food101'
    },
    {
      id: 'backend',
      name: 'Backend, APIs & Automation',
      code: 'N03_API',
      category: 'Server Engineering',
      description: 'Enterprise API development in FastAPI, Flask, Node.js, and Express.js with Pydantic validation, JWT auth, and n8n workflow automation.',
      tech: ['FastAPI', 'Flask', 'Node.js', 'Express.js', 'Pydantic', 'JWT Auth', 'n8n'],
      linkedProject: 'proj-1',
      linkedProjectName: 'FinPilot AI',
      sla: 'API & Workflows'
    },
    {
      id: 'data',
      name: 'Databases & Vector Search',
      code: 'N04_DB',
      category: 'Storage & Retrieval',
      description: 'Qdrant vector search for RAG, MongoDB text search & compound indexing, aggregation pipelines, and relational SQL.',
      tech: ['Qdrant', 'MongoDB', 'SQL', 'Compound Indexing', 'Aggregation'],
      linkedProject: 'proj-4',
      linkedProjectName: 'Job Portal',
      sla: 'Qdrant + -25% Mongo'
    },
    {
      id: 'fullstack',
      name: 'Frontend Engineering',
      code: 'N05_UI',
      category: 'Client Interfaces',
      description: 'Interactive React.js interfaces for enterprise AI dashboards, grievance platforms, and responsive Tailwind CSS applications.',
      tech: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
      linkedProject: 'proj-samadhan',
      linkedProjectName: 'SAMADHAN Platform',
      sla: 'Responsive UI'
    },
    {
      id: 'rag',
      name: 'Data & Model Evaluation',
      code: 'N06_EVAL',
      category: 'Data Science',
      description: 'Feature engineering, Pandas & NumPy pipelines, Matplotlib & Seaborn diagnostics, confusion matrices, and error analysis.',
      tech: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Feature Engineering'],
      linkedProject: 'proj-3',
      linkedProjectName: 'Food Vision',
      sla: '76% / 101 Classes'
    },
    {
      id: 'cloud',
      name: 'Core Languages',
      code: 'N07_LANG',
      category: 'Foundations',
      description: 'Production development across Python, Java, JavaScript, and SQL for AI orchestration, backend services, and web interfaces.',
      tech: ['Python', 'Java', 'JavaScript', 'SQL'],
      linkedProject: 'proj-1',
      linkedProjectName: 'FinPilot AI',
      sla: '4 Core Languages'
    },
    {
      id: 'security',
      name: 'DevOps, Testing & Security',
      code: 'N08_OPS',
      category: 'Quality & Infra',
      description: 'Containerized deployments with Docker, Git/GitHub version control, Postman API testing, debugging, security audits, Vercel & Render.',
      tech: ['Docker', 'Git', 'GitHub', 'Postman', 'n8n', 'Vercel', 'Render'],
      linkedProject: 'proj-samadhan',
      linkedProjectName: 'SAMADHAN Platform',
      sla: 'Audits & CI/CD'
    }
  ],

  fieldNotes: [
    {
      id: 'note-1',
      date: 'DDCPL Enterprise',
      title: 'Tender Intelligence, Sales CRM & RAG Workflow Automation',
      topic: 'Enterprise AI & LangGraph',
      readTime: 'Current Work',
      summary: 'Integrating RAG pipelines, Qdrant vector retrieval, LLMs, and n8n workflow automation into enterprise applications backed by systematic debugging and security audits.',
      takeaways: [
        'Grounded retrieval over enterprise documents via Qdrant vector indexing and LangGraph.',
        'API-driven workflow automation connecting LLM outputs to Tender Intelligence and Sales CRM.',
        'End-to-end software testing, debugging, and security audits for production readiness.'
      ]
    },
    {
      id: 'note-2',
      date: 'FinPilot AI',
      title: 'Structured & Compliance-Aware LLM Pipelines with Pydantic',
      topic: 'GenAI & FastAPI',
      readTime: 'ET Hackathon',
      summary: 'Enforcing deterministic JSON schemas on Google Gemini outputs via FastAPI + Pydantic alongside prompt guardrails to prevent speculative stock advice for beginner investors.',
      takeaways: [
        'Multi-dimensional financial health scoring (0–100 scale) from income, savings, expenses, and risk tolerance.',
        'Pydantic output parsing eliminates malformed LLM responses at the API boundary.',
        'Safety guardrails constrain recommendations to compliant, beginner-safe guidance.'
      ]
    },
    {
      id: 'note-3',
      date: 'Fake Image Detection',
      title: 'Explainable Media Forensics with ELA, DWT-DCT-SVD & Grad-CAM',
      topic: 'Computer Vision & XAI',
      readTime: 'Research Manuscript',
      summary: 'Combining compression-artifact preprocessing (Error Level Analysis and DWT-DCT-SVD watermarking) with CNN ensembles and Grad-CAM spatial forgery heatmaps on CASIA v2.0.',
      takeaways: [
        'ELA and frequency-domain transforms expose manipulation traces invisible to human eyes.',
        'Fine-tuned transfer learning CNN architectures improve generalization on unseen edits.',
        'Grad-CAM highlights exact tampered regions for interpretable forensic verification.'
      ]
    }
  ],

  projects: [
    {
      id: 'proj-sampatti',
      title: 'Ask Sampatti Chatbot',
      tagline: 'Featured conversational AI assistant powered by LLM and RAG retrieval pipelines.',
      category: 'Featured · Conversational AI & RAG',
      featured: true,
      problem: 'Users seeking domain-specific answers need accurate, context-grounded conversational guidance rather than manual document navigation.',
      solution: 'Engineered an interactive AI chatbot integrating LLM orchestration with retrieval-augmented generation (RAG) and structured API responses.',
      highlights: [
        'Context-aware conversational querying backed by RAG retrieval workflows.',
        'Clean, responsive React.js chat interface for seamless multi-turn interaction.',
        'Structured API backend connecting prompt orchestration to domain knowledge.'
      ],
      technologies: ['Python', 'LangChain', 'RAG', 'LLMs', 'Qdrant', 'React.js'],
      githubUrl: 'https://github.com/soumikdalei',
      metrics: {
        status: 'Featured',
        architecture: 'RAG + LLM',
        interface: 'Conversational UI'
      }
    },
    {
      id: 'proj-samadhan',
      title: 'SAMADHAN — Government Grievance Platform',
      tagline: 'Featured full-stack civic platform for structured grievance intake, routing, and resolution tracking.',
      category: 'Featured · Full-Stack & Intelligent Systems',
      featured: true,
      problem: 'Public grievance portals often suffer from unstructured complaint submissions, opaque routing, and limited status visibility.',
      solution: 'Built a full-stack grievance management platform streamlining citizen issue submission, intelligent categorization, and end-to-end tracking.',
      highlights: [
        'Structured citizen grievance intake with category routing and workflow tracking.',
        'Full-stack web architecture linking frontend dashboards with REST APIs and persistent storage.',
        'Designed for clarity, accessibility, and accountable resolution progress.'
      ],
      technologies: ['React.js', 'Node.js', 'Python', 'MongoDB', 'SQL', 'REST APIs'],
      githubUrl: 'https://github.com/soumikdalei',
      metrics: {
        status: 'Featured',
        domain: 'Civic Tech',
        scope: 'Full-Stack'
      }
    },
    {
      id: 'proj-1',
      title: 'FinPilot AI — AI-Powered Financial Advisory System',
      tagline: 'End-to-end LangChain + Gemini advisory platform delivering structured, compliance-aware financial guidance.',
      category: 'GenAI & FastAPI',
      featured: true,
      problem: 'Unconstrained LLM prompts frequently produce unstructured responses or speculative stock advice unsuitable for beginner retail investors.',
      solution: 'Engineered a modular FastAPI backend with LangChain, Google Generative AI (Gemini), and Pydantic schema validation paired with a 0–100 financial health scoring engine and an interactive React.js frontend.',
      highlights: [
        'Multi-dimensional financial health scoring engine (0–100 scale) evaluating income, savings, expenses, and risk tolerance.',
        'Pydantic schema validation for reliable, type-safe structured LLM output parsing.',
        'Prompt-pipeline safety guardrails preventing speculative stock recommendations; built during ET Hackathon.'
      ],
      technologies: ['Python', 'FastAPI', 'LangChain', 'Gemini AI', 'React.js', 'Pydantic'],
      githubUrl: 'https://github.com/soumikdalei',
      metrics: {
        scoring: '0–100 Scale',
        validation: 'Pydantic',
        context: 'ET Hackathon'
      }
    },
    {
      id: 'proj-2',
      title: 'Fake Image Detection System — Deep Learning Research',
      tagline: 'Explainable CNN ensemble for detecting AI-generated and digitally manipulated images on CASIA v2.0.',
      category: 'Computer Vision & XAI',
      featured: true,
      problem: 'Modern image manipulations and AI-generated artifacts leave subtle compression and frequency anomalies invisible to the human eye.',
      solution: 'Developed a CNN ensemble combining Error Level Analysis (ELA) and DWT-DCT-SVD watermarking preprocessing with fine-tuned transfer learning and Grad-CAM visual heatmaps.',
      highlights: [
        'Evaluated on the CASIA v2.0 benchmark dataset using ELA and DWT-DCT-SVD feature extraction.',
        'Integrated Grad-CAM to generate spatial heatmaps pinpointing manipulated regions for explainability.',
        'Applied fine-tuned CNN transfer learning to generalize across unseen manipulation types; submitted as an academic manuscript.'
      ],
      technologies: ['Python', 'TensorFlow', 'Keras', 'CNN', 'ELA', 'DWT-DCT-SVD', 'Grad-CAM', 'CASIA v2.0'],
      githubUrl: 'https://github.com/soumikdalei',
      metrics: {
        dataset: 'CASIA v2.0',
        explainability: 'Grad-CAM',
        forensics: 'ELA + DWT-DCT-SVD'
      }
    },
    {
      id: 'proj-3',
      title: 'Food Vision — Deep Learning Image Classification',
      tagline: '101-category multi-class visual classifier powered by EfficientNetB0 transfer learning.',
      category: 'Deep Learning',
      featured: false,
      problem: 'Fine-grained classification across 101 visually diverse food categories risks severe overfitting when training from scratch.',
      solution: 'Implemented transfer learning on EfficientNetB0 in TensorFlow/Keras with data augmentation, learning rate scheduling, and systematic misclassification diagnostics.',
      highlights: [
        'Achieved 76% test accuracy across all 101 food categories on the Food101 dataset.',
        'Applied data augmentation, learning rate scheduling, and targeted fine-tuning to curb overfitting.',
        'Diagnosed failure cases with accuracy/loss curves, confusion matrices, and misclassification analysis.'
      ],
      technologies: ['Python', 'TensorFlow', 'Keras', 'EfficientNetB0', 'Transfer Learning', 'Google Colab'],
      githubUrl: 'https://github.com/soumikdalei',
      metrics: {
        accuracy: '76% Test',
        classes: '101 Categories',
        backbone: 'EfficientNetB0'
      }
    },
    {
      id: 'proj-4',
      title: 'Job Portal — Full Stack Web Application',
      tagline: 'Production MERN stack recruitment platform with JWT role-based access and indexed search.',
      category: 'MERN Full-Stack',
      featured: false,
      problem: 'Multi-filter job discovery queries slow down rapidly as listings grow without dedicated text and compound indexing.',
      solution: 'Built a full-stack React.js, Node.js, Express.js, and MongoDB application with JWT authentication, real-time tracking, and compound-indexed search deployed on Vercel.',
      highlights: [
        'Role-based access control (recruiter and applicant) secured with JWT authentication.',
        'Integrated MongoDB text search and compound indexing, reducing job query response time by 25%.',
        'Multi-filter job search, real-time application status tracking, and Vercel CI/CD deployment.'
      ],
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Vercel'],
      githubUrl: 'https://github.com/soumikdalei',
      metrics: {
        latencyCut: '-25% Query Time',
        auth: 'JWT RBAC',
        hosting: 'Vercel CI/CD'
      }
    }
  ],

  // Current Professional Position (Work Section)
  workExperience: [
    {
      id: 'work-ddcpl',
      role: 'AI Associate Solutions Engineer',
      company: 'Dimension Digital Controllers Pvt. Ltd. (DDCPL)',
      period: 'Current Position',
      current: true,
      location: 'Enterprise AI & Software Engineering',
      summary: 'Building AI-powered enterprise applications and intelligent automation solutions spanning Tender Intelligence, Sales CRM, RAG pipelines, and full-stack APIs.',
      contributions: [
        'Developing an AI-powered Tender Intelligence & Sales CRM platform for enterprise workflows.',
        'Architecting end-to-end enterprise applications with RAG and LLM integration (LangChain, LangGraph, Qdrant).',
        'Engineering backend APIs and automated workflows using Python, FastAPI, Flask, Node.js, Docker, and n8n.',
        'Conducting software testing, debugging, and security audits to maintain production reliability.'
      ],
      technologies: ['Python', 'LangChain', 'LangGraph', 'RAG', 'Qdrant', 'React.js', 'Node.js', 'Flask', 'MongoDB', 'SQL', 'Docker', 'n8n']
    }
  ],

  // Additional Key Engineering Milestones & Research
  experience: [
    {
      id: 'milestone-1',
      role: 'ET Hackathon — AI Financial Advisory Prototype (FinPilot AI)',
      company: 'Hackathon Engineering Build',
      period: 'Project Highlight',
      location: 'FastAPI · LangChain · Gemini · React.js',
      summary: 'Built a full-stack compliance-aware financial advisory application under strict hackathon time constraints.',
      contributions: [
        'Designed a 0–100 financial health scoring engine evaluating user income, savings, expenses, and risk tolerance.',
        'Enforced type-safe LLM responses via FastAPI + Pydantic structured output parsing and safety guardrails.',
        'Delivered an interactive React.js UI for real-time financial profiling and insight rendering.'
      ],
      technologies: ['Python', 'FastAPI', 'LangChain', 'Gemini AI', 'React.js', 'Pydantic']
    },
    {
      id: 'milestone-2',
      role: 'Deep Learning Forensics Research (Fake Image Detection)',
      company: 'Academic Research Manuscript',
      period: 'Research Project',
      location: 'TensorFlow · Keras · CASIA v2.0',
      summary: 'Researched explainable image forgery detection combining frequency-domain watermarking with CNN ensembles.',
      contributions: [
        'Built ELA and DWT-DCT-SVD preprocessing pipelines to uncover hidden manipulation and compression traces.',
        'Integrated Grad-CAM spatial activation heatmaps to explain model forgery predictions.',
        'Fine-tuned CNN transfer learning ensembles on CASIA v2.0 and submitted findings as an academic manuscript.'
      ],
      technologies: ['Python', 'TensorFlow', 'Keras', 'CNN', 'ELA', 'DWT-DCT-SVD', 'Grad-CAM']
    },
    {
      id: 'milestone-3',
      role: 'Full-Stack MERN Architecture & Search Optimization (Job Portal)',
      company: 'Production Web Deployment',
      period: 'Full-Stack Build',
      location: 'React.js · Node.js · MongoDB · Vercel',
      summary: 'Engineered and shipped a role-based recruitment platform with optimized MongoDB query indexing.',
      contributions: [
        'Implemented recruiter/applicant RBAC with JWT authentication and real-time application tracking.',
        'Cut job query response latency by 25% using MongoDB text search and compound indexes.',
        'Configured continuous deployment on Vercel with Tailwind CSS responsive UI.'
      ],
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Vercel']
    }
  ],

  education: [
    {
      id: 'edu-1',
      degree: 'B.Tech, Computer Science & Engineering',
      institution: 'ITER, SOA University',
      period: '2022 – 2026',
      location: 'Bhubaneshwar, India',
      honors: 'CGPA: 8.19 / 10',
      coursework: [
        'Machine Learning & Deep Learning',
        'Data Structures & Algorithms',
        'Database Management Systems (SQL & MongoDB)',
        'Software Engineering & Web Technologies',
        'Python, Java & JavaScript Programming'
      ],
      focus: 'Focused on artificial intelligence, deep learning computer vision, LLM systems, and full-stack software development.'
    },
    {
      id: 'edu-2',
      degree: 'Class XII (ISC)',
      institution: 'De Paul School, Berhampur',
      period: '2020 – 2021',
      location: 'Berhampur, Odisha',
      honors: 'Percentage: 83.2%',
      coursework: [],
      focus: 'Higher secondary science and computer foundations.'
    }
  ],

  certifications: [
    {
      id: 'cert-1',
      name: 'Oracle Cloud Infrastructure AI Foundations Associate',
      issuer: 'Oracle',
      issued: '2025',
      badge: 'Cloud AI'
    },
    {
      id: 'cert-2',
      name: 'Salesforce Agentblazer Champion',
      issuer: 'Salesforce',
      issued: '2025',
      badge: 'AI Agents'
    },
    {
      id: 'cert-3',
      name: 'Intro to Data Science',
      issuer: 'Verified Certification',
      issued: '2025',
      badge: 'Data Science'
    },
    {
      id: 'cert-4',
      name: 'Python & Java Programming Certifications',
      issuer: 'Verified Certification',
      issued: '2025',
      badge: 'Core Languages'
    }
  ]
};
