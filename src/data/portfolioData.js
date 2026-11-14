/**
 * OBSIDIAN PORTFOLIO DATA ARCHITECTURE
 * 
 * Centralized content source for the portfolio.
 * Placeholders are cleanly demarcated and ready to be populated
 * with your verified personal and professional details.
 */

export const portfolioData = {
  personal: {
    name: "[Your Name]",
    initials: "YD",
    title: "AI Engineer & Distributed Systems Architect",
    tagline: "Engineering resilient distributed software, production LLM pipelines, and high-performance enterprise applications.",
    status: {
      available: true,
      label: "Available for engineering roles & advisory",
      location: "San Francisco, CA / Remote"
    },
    contact: {
      email: "contact@yourdomain.com",
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
    },
    resume: {
      url: "/resume.pdf",
      fileName: "Resume_Engineering.pdf",
      fileSize: "142 KB",
      updatedDate: "Q4 2024"
    }
  },

  about: {
    headline: "Architecting intelligent systems at the intersection of applied machine learning and resilient software engineering.",
    narrative: [
      "I am an engineer focused on turning cutting-edge machine learning research into dependable, enterprise-scale production systems. My work spans the complete lifecycle of modern software: from low-latency distributed backend architectures to context-aware generative AI pipelines.",
      "I believe true engineering excellence lies in simplicity, deterministic reliability, and meticulous attention to user ergonomics. Whether optimizing inference latency for billion-parameter foundation models or designing event-driven data streaming pipelines, my goal is to build software that scales gracefully under real-world load."
    ],
    philosophy: "Deterministic architecture. Scalable state machines. Empirical verification.",
    pillars: [
      {
        id: "01",
        title: "AI & Applied ML",
        description: "Designing end-to-end machine learning pipelines, fine-tuning task-specific models, and optimizing runtime inference across heterogeneous compute clusters."
      },
      {
        id: "02",
        title: "LLM & Agentic Systems",
        description: "Building production RAG architectures, multi-agent orchestration frameworks, and robust evaluation harnesses with deterministic guardrails."
      },
      {
        id: "03",
        title: "Distributed Backend",
        description: "Architecting high-throughput microservices, concurrent asynchronous queues, and resilient database topologies with strict consistency guarantees."
      },
      {
        id: "04",
        title: "System Ergonomics & UI",
        description: "Crafting fluid, responsive frontend experiences and observability dashboards that make complex computational systems intuitively accessible."
      }
    ],
    metrics: [
      { label: "Production Deployments", value: "24+" },
      { label: "Target Uptime Reliability", value: "99.99%" },
      { label: "Distributed Event Throughput", value: "50k/s" },
      { label: "Model Latency Reduction", value: "4.2x" }
    ]
  },

  skills: [
    {
      category: "Artificial Intelligence & ML",
      icon: "Cpu",
      description: "Deep learning models, neural training loops, and applied algorithmic systems.",
      items: ["PyTorch", "TensorFlow", "Scikit-Learn", "Hugging Face", "Model Quantization", "CUDA Basics", "Vector Embeddings"]
    },
    {
      category: "Generative AI & LLM Systems",
      icon: "Sparkles",
      description: "Agentic workflows, retrieval-augmented generation, and foundation model orchestration.",
      items: ["LangChain", "LlamaIndex", "Semantic Kernel", "RAG Pipelines", "Prompt Engineering", "Fine-Tuning (LoRA)", "Evaluation Harnesses"]
    },
    {
      category: "Backend & Distributed Systems",
      icon: "Server",
      description: "Scalable APIs, concurrent services, and enterprise-grade message passing.",
      items: ["Python / FastAPI", "Node.js / Express", "Go / Rust (Basics)", "RESTful APIs", "gRPC / Protobuf", "WebSockets", "Event-Driven Queues"]
    },
    {
      category: "Frontend & UI Engineering",
      icon: "Layout",
      description: "Performant, accessible, and kinetic web interfaces built with modern reactive libraries.",
      items: ["React 18/19", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vite", "Web Accessibility (WCAG)"]
    },
    {
      category: "Databases & Data Engineering",
      icon: "Database",
      description: "High-integrity relational schemas, vector databases, and real-time cache layers.",
      items: ["PostgreSQL", "MongoDB", "Redis", "Pinecone / Qdrant", "ChromaDB", "Apache Kafka", "SQL Optimization"]
    },
    {
      category: "Cloud, Infrastructure & MLOps",
      icon: "Cloud",
      description: "Automated CI/CD pipelines, container orchestration, and cloud deployments.",
      items: ["Docker", "Kubernetes", "AWS / GCP", "GitHub Actions", "Terraform", "Model Monitoring", "Linux Systems"]
    }
  ],

  experience: [
    {
      id: "exp-1",
      role: "Senior AI Systems Engineer / Software Architect",
      company: "[Company / Organization Name]",
      period: "2023 — Present",
      location: "San Francisco, CA (Hybrid)",
      summary: "Leading the architectural design and deployment of real-time enterprise AI platforms and autonomous agentic workflows.",
      contributions: [
        "Architected an enterprise RAG retrieval pipeline querying over 5M+ technical documents with sub-200ms latency.",
        "Engineered asynchronous microservices handling high-concurrency websocket streams for conversational AI tooling.",
        "Collaborated with cross-functional product and security teams to implement deterministic guardrails and PII masking."
      ],
      technologies: ["Python", "FastAPI", "React", "PostgreSQL", "Redis", "Docker", "AWS"]
    },
    {
      id: "exp-2",
      role: "Machine Learning & Full-Stack Developer",
      company: "[Previous Company / Tech Venture]",
      period: "2021 — 2023",
      location: "New York, NY / Remote",
      summary: "Developed predictive analytics microservices and modern analytical dashboards for high-growth SaaS clients.",
      contributions: [
        "Built predictive data pipelines serving real-time inferences with 99.9% uptime SLA.",
        "Spearheaded redesign of the developer console with React and Tailwind, improving task completion times by 35%.",
        "Configured end-to-end automated testing and containerized CI/CD deployment pipelines."
      ],
      technologies: ["TypeScript", "React", "Node.js", "PyTorch", "Docker", "Tailwind CSS"]
    },
    {
      id: "exp-3",
      role: "Software Engineering Fellow / Research Intern",
      company: "[Lab / Institution / Tech Incubator]",
      period: "2020 — 2021",
      location: "Campus / Remote",
      summary: "Investigated computational intelligence algorithms and built prototype tooling for automated code analysis.",
      contributions: [
        "Authored exploratory benchmarks comparing neural transformer performance against traditional statistical baselines.",
        "Contributed to internal developer tooling and open-source documentation repositories."
      ],
      technologies: ["Python", "Git", "Scikit-Learn", "Flask", "Linux"]
    }
  ],

  projects: [
    {
      id: "proj-1",
      title: "OmniFlow — Autonomous LLM Agent Mesh",
      tagline: "Decentralized multi-agent orchestration runtime with deterministic verification loops.",
      category: "AI & Distributed Systems",
      featured: true,
      problem: "Standard generative agent frameworks frequently suffer from non-deterministic hallucinations, infinite execution loops, and poor observability in mission-critical enterprise environments.",
      solution: "Engineered a state-machine driven agentic mesh where specialized worker nodes execute discrete sub-tasks governed by a strict evaluator-critic feedback consensus protocol.",
      highlights: [
        "Zero-shot tool invocation with structured schema validation via Pydantic.",
        "Distributed tracing and replay debugger providing complete state lineage.",
        "Reduced token consumption by 38% through semantic context compaction."
      ],
      technologies: ["Python", "FastAPI", "React", "Tailwind CSS", "Redis", "ChromaDB"],
      demoUrl: "https://demo.example.com/omniflow",
      githubUrl: "https://github.com/example/omniflow",
      metrics: {
        stars: "1.4k",
        latency: "<180ms",
        accuracy: "98.4%"
      }
    },
    {
      id: "proj-2",
      title: "NeuralParse — High-Throughput Document Intelligence",
      tagline: "Multimodal parsing engine converting dense unstructured PDFs into structured relational knowledge graphs.",
      category: "Computer Vision & NLP",
      featured: true,
      problem: "Complex enterprise documents with nested financial tables, diagrams, and multi-column layouts fail when fed into traditional OCR tools.",
      solution: "Implemented an end-to-end multimodal pipeline combining spatial vision transformers with LLM-based hierarchical schema extraction and cross-reference validation.",
      highlights: [
        "Hybrid layout-aware tokenization preserving visual coordinate geometry.",
        "Automated extraction of financial balance sheets directly into verified JSON/SQL schemas.",
        "Processes 100+ page enterprise reports in under 12 seconds."
      ],
      technologies: ["PyTorch", "FastAPI", "Next.js", "PostgreSQL", "Docker"],
      demoUrl: "https://demo.example.com/neuralparse",
      githubUrl: "https://github.com/example/neuralparse",
      metrics: {
        accuracy: "99.1%",
        throughput: "12s/100pg",
        f1Score: "0.96"
      }
    },
    {
      id: "proj-3",
      title: "AuraDB — Distributed Hybrid Vector Engine",
      tagline: "Lightweight in-memory vector index combining HNSW graphs with transactional ACID storage.",
      category: "Data Engineering",
      featured: true,
      problem: "Existing vector databases require separate primary storage engines, resulting in high synchronization latency and consistency drift.",
      solution: "Architected a unified dual-engine storage layer supporting transactional metadata filtering alongside approximate nearest-neighbor vector search.",
      highlights: [
        "SIMD-accelerated cosine distance and dot-product calculations.",
        "Write-ahead log (WAL) ensuring zero data loss on node failure.",
        "Sub-10ms queries across 1,000,000 indexed 768-dimensional embeddings."
      ],
      technologies: ["Go / Python", "C++ bindings", "RocksDB", "gRPC", "Docker"],
      demoUrl: "https://demo.example.com/auradb",
      githubUrl: "https://github.com/example/auradb",
      metrics: {
        indexSize: "1M Vectors",
        p99Latency: "8.4ms",
        throughput: "24k QPS"
      }
    },
    {
      id: "proj-4",
      title: "PulseGuard — Real-Time API Observability Mesh",
      tagline: "Kernel-level eBPF telemetry collector and dynamic tracing dashboard for microservices.",
      category: "Cloud & DevTools",
      featured: false,
      problem: "Traditional logging agents introduce CPU overhead and fail to capture kernel-level network latency bottlenecks.",
      solution: "Built a non-invasive telemetry daemon running eBPF probes with an ultra-responsive React/WebGL tracing canvas.",
      highlights: [
        "Sub-1% CPU runtime overhead under 100k requests/sec.",
        "Live topological dependency map rendering service bottlenecks in real time."
      ],
      technologies: ["React", "TypeScript", "Tailwind CSS", "eBPF / Go", "ClickHouse"],
      demoUrl: "https://demo.example.com/pulseguard",
      githubUrl: "https://github.com/example/pulseguard",
      metrics: {
        overhead: "<1% CPU",
        fps: "60 FPS WebGL"
      }
    }
  ],

  education: [
    {
      id: "edu-1",
      degree: "Bachelor of Technology in Computer Science & Engineering",
      institution: "[Your University / Institute Name]",
      period: "2020 — 2024",
      location: "[City, Country]",
      honors: "First Class with Distinction (GPA: 3.9/4.0 or equivalent)",
      coursework: [
        "Distributed Systems",
        "Machine Learning & Artificial Intelligence",
        "Data Structures & Advanced Algorithms",
        "Database Management Systems",
        "Computer Networks & Security"
      ],
      focus: "Specialized in scalable software systems, statistical inference, and deep neural architectures."
    }
  ],

  certifications: [
    {
      id: "cert-1",
      name: "AWS Certified Solutions Architect",
      issuer: "Amazon Web Services (AWS)",
      issued: "2024",
      credentialId: "AWS-SAA-884920",
      verifyUrl: "https://aws.amazon.com/verification",
      badge: "Cloud Architecture"
    },
    {
      id: "cert-2",
      name: "Deep Learning Specialization",
      issuer: "DeepLearning.AI / Coursera",
      issued: "2023",
      credentialId: "DLAI-DL-99412",
      verifyUrl: "https://coursera.org/verify",
      badge: "Machine Learning"
    },
    {
      id: "cert-3",
      name: "TensorFlow Developer Certificate",
      issuer: "Google Developers",
      issued: "2023",
      credentialId: "TF-DEV-55102",
      verifyUrl: "https://tensorflow.org/certificate",
      badge: "Deep Learning"
    }
  ]
};
