/**
 * PROJECT NEXUS // MASTER DATA STORE
 * 
 * Centralized content repository for Project NEXUS.
 * Text is art-directed for technical credibility, precision,
 * and authentic systems engineering authority.
 * Placeholders remain clearly marked for verified candidate details.
 */

export const portfolioData = {
  personal: {
    name: "[Your Name]",
    initials: "YN",
    title: "AI Systems Engineer & Distributed Architect",
    tagline: "Architecting deterministic machine intelligence, high-throughput microservices, and sub-second inference runtimes for mission-critical enterprise environments.",
    status: {
      available: true,
      label: "Available for Strategic Mandates & Technical Advisory",
      location: "San Francisco, CA / Remote",
      latency: "Sub-24h Dispatch"
    },
    contact: {
      email: "contact@yourdomain.com",
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
    },
    resume: {
      url: "/resume.pdf",
      fileName: "Nexus_Engineering_Dossier.pdf",
      fileSize: "142 KB",
      updatedDate: "Q4 2024"
    }
  },

  about: {
    headline: "Transforming stochastic foundation models into deterministic, enterprise-grade production infrastructure.",
    narrative: [
      "Modern machine learning fails in enterprise deployment not from model weakness, but from architectural entropy: unmonitored hallucinations, non-deterministic tool calls, and high-concurrency synchronization stalls. My engineering focus is eliminating these failure modes through rigorous state machines, evaluation harnesses, and low-level concurrency optimization.",
      "From kernel-level eBPF telemetry to distributed vector search with transactional ACID guarantees, I build systems engineered to withstand real-world enterprise load with predictable tail latency."
    ],
    philosophy: "Deterministic architecture. Scalable state machines. Empirical verification.",
    pillars: [
      {
        id: "01",
        title: "AI & Neural Compute",
        description: "Task-specific model fine-tuning, quantization pipelines (LoRA/QLoRA), and optimizing runtime inference kernels on specialized compute clusters."
      },
      {
        id: "02",
        title: "LLM & Agentic Mesh",
        description: "Multi-agent evaluator-critic consensus loops, context compaction protocols, and strict Pydantic runtime schema validation."
      },
      {
        id: "03",
        title: "Distributed Microservices",
        description: "High-throughput asynchronous message queues, gRPC streaming topologies, and fault-tolerant consensus mechanisms with strict linearizability."
      },
      {
        id: "04",
        title: "System Ergonomics & UI",
        description: "Accessible, kinetic web applications and real-time observability telemetry canvases that make complex distributed state intelligible."
      }
    ],
    metrics: [
      { label: "Target Uptime SLA", value: "99.99%" },
      { label: "Peak Stream Throughput", value: "50k/s" },
      { label: "Inference Latency Cut", value: "4.2x" },
      { label: "Production Deployments", value: "24+" }
    ]
  },

  nexusDomains: [
    {
      id: 'ai-core',
      name: 'AI Engineering & Neural Compute',
      code: 'N01_AI',
      category: 'Foundation ML',
      description: 'Statistical modeling, deep learning architectures, gradient optimization, and model inference acceleration on specialized hardware.',
      tech: ['PyTorch', 'TensorFlow', 'CUDA', 'Hugging Face', 'Quantization'],
      linkedProject: 'proj-2',
      linkedProjectName: 'NeuralParse',
      sla: 'Sub-12ms inference'
    },
    {
      id: 'genai',
      name: 'Generative AI & Agentic Systems',
      code: 'N02_AGENTS',
      category: 'LLM Systems',
      description: 'Multi-agent consensus execution loops, semantic context compaction, and deterministic validation harnesses for LLMs.',
      tech: ['LangChain', 'LlamaIndex', 'RAG Pipelines', 'Pydantic Guardrails', 'Fine-Tuning'],
      linkedProject: 'proj-1',
      linkedProjectName: 'OmniFlow',
      sla: '<180ms pipeline'
    },
    {
      id: 'rag',
      name: 'RAG & Knowledge Retrieval',
      code: 'N03_RAG',
      category: 'Semantic Search',
      description: 'Hybrid sparse-dense retrieval engines, cross-encoder re-ranking, and dynamic chunking pipelines over massive document corpora.',
      tech: ['Pinecone', 'Qdrant', 'BM25 + Dense', 'Embedding Models', 'Chunking'],
      linkedProject: 'proj-2',
      linkedProjectName: 'NeuralParse',
      sla: '98.4% MRR'
    },
    {
      id: 'backend',
      name: 'Backend & Distributed Systems',
      code: 'N04_DIST',
      category: 'Core Infra',
      description: 'High-throughput concurrent message passing, asynchronous task workers, and resilient fault-tolerant distributed consensus topologies.',
      tech: ['Python / FastAPI', 'Node.js', 'Go', 'gRPC / Protobuf', 'Redis Queues'],
      linkedProject: 'proj-3',
      linkedProjectName: 'AuraDB',
      sla: '50K QPS capacity'
    },
    {
      id: 'fullstack',
      name: 'Full-Stack & Interaction Architecture',
      code: 'N05_UI',
      category: 'Interface',
      description: 'Precision digital craftsmanship, kinetic motion physics, accessible component architecture, and high-framerate real-time data visualization.',
      tech: ['React 18/19', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Three.js'],
      linkedProject: 'proj-4',
      linkedProjectName: 'PulseGuard',
      sla: '60 FPS WebGL'
    },
    {
      id: 'data',
      name: 'Database Engines & Vector Stores',
      code: 'N06_DATA',
      category: 'Storage',
      description: 'Hybrid relational schemas, approximate nearest-neighbor vector indexes, WAL crash recovery, and real-time streaming ETL.',
      tech: ['PostgreSQL', 'ChromaDB', 'Redis', 'Kafka', 'RocksDB'],
      linkedProject: 'proj-3',
      linkedProjectName: 'AuraDB',
      sla: '8.4ms p99 query'
    },
    {
      id: 'cloud',
      name: 'Cloud, Infrastructure & MLOps',
      code: 'N07_OPS',
      category: 'Cloud Systems',
      description: 'Automated CI/CD pipelines, container orchestration, eBPF non-invasive kernel telemetry, and distributed tracing observability.',
      tech: ['Docker', 'Kubernetes', 'eBPF / Go', 'GitHub Actions', 'AWS / Cloud'],
      linkedProject: 'proj-4',
      linkedProjectName: 'PulseGuard',
      sla: '<1% CPU overhead'
    },
    {
      id: 'security',
      name: 'Deterministic Systems & Guardrails',
      code: 'N08_SEC',
      category: 'Governance',
      description: 'Runtime contract verification, PII redaction filters, hallucination evaluators, and state-machine driven compliance bounds.',
      tech: ['Pydantic', 'OpenTelemetry', 'JSONSchema', 'Zero Trust', 'Cryptographic Proofs'],
      linkedProject: 'proj-1',
      linkedProjectName: 'OmniFlow',
      sla: '100% Schema Validity'
    }
  ],

  fieldNotes: [
    {
      id: 'note-1',
      date: 'OCT 2024',
      title: 'Eliminating Hallucinations in Multi-Agent Evaluator Loops',
      topic: 'LLM Systems Architecture',
      readTime: '4 min read',
      summary: 'Why naive single-pass generation fails under enterprise validation, and how implementing strict evaluator-critic consensus state machines reduces semantic drift by 38%.',
      takeaways: [
        'Decoupling generation from evaluation prevents recursive error compounding.',
        'Schema-enforced JSON generation via Pydantic terminates malformed tool calls.',
        'Replay state trees provide deterministic observability for non-deterministic model calls.'
      ]
    },
    {
      id: 'note-2',
      date: 'AUG 2024',
      title: 'Vector Index Ergonomics: Combining HNSW with Transactional ACID Storage',
      topic: 'Data Systems',
      readTime: '6 min read',
      summary: 'Analyzing the architectural latency tax of decoupling standalone vector databases from operational storage, and engineering a unified in-memory engine.',
      takeaways: [
        'Inter-service network hops between primary databases and vector stores dominate tail latency.',
        'SIMD-accelerated cosine distance yields 4.2x throughput improvements on commodity x86 hardware.',
        'Write-Ahead Logging (WAL) guarantees zero vector index corruption during node failure.'
      ]
    },
    {
      id: 'note-3',
      date: 'JUN 2024',
      title: 'Non-Invasive Observability: Instrumenting Distributed Services via eBPF',
      topic: 'Infrastructure & Linux',
      readTime: '5 min read',
      summary: 'Leveraging kernel-level packet tracing to diagnose microservice latency bottlenecks without introducing bytecode modification or CPU overhead.',
      takeaways: [
        'eBPF probes run directly inside the Linux kernel with sub-1% runtime overhead.',
        'Topological dependency graphs are derived dynamically from raw socket event streams.',
        'Nanosecond-resolution latency histograms reveal tail anomalies masked by average metric rollups.'
      ]
    }
  ],

  projects: [
    {
      id: 'proj-1',
      title: 'OmniFlow — Autonomous LLM Agent Mesh',
      tagline: 'Decentralized multi-agent orchestration runtime with deterministic verification loops.',
      category: 'AI & Distributed Systems',
      featured: true,
      problem: 'Enterprise LLM deployments encounter compounding hallucinations, unpredictable execution loops, and opaque state failure when autonomous agents invoke real-world APIs.',
      solution: 'Engineered a state-machine driven agentic mesh where specialized worker nodes execute bounded sub-tasks governed by a strict evaluator-critic consensus protocol.',
      highlights: [
        'Zero-shot tool invocation with structured schema validation via Pydantic.',
        'Distributed tracing and replay debugger providing complete state lineage.',
        'Reduced token consumption by 38% through semantic context compaction.'
      ],
      technologies: ['Python', 'FastAPI', 'React', 'Tailwind CSS', 'Redis', 'ChromaDB'],
      demoUrl: 'https://demo.example.com/omniflow',
      githubUrl: 'https://github.com/example/omniflow',
      metrics: {
        stars: '1.4k',
        latency: '<180ms',
        accuracy: '98.4%'
      }
    },
    {
      id: 'proj-2',
      title: 'NeuralParse — High-Throughput Document Intelligence',
      tagline: 'Multimodal parsing engine converting dense unstructured PDFs into relational knowledge graphs.',
      category: 'Computer Vision & NLP',
      featured: true,
      problem: 'Complex enterprise documents featuring multi-column layouts, nested balance sheets, and technical diagrams break conventional OCR and text tokenizers.',
      solution: 'Implemented an end-to-end multimodal pipeline combining spatial vision transformers with LLM-based hierarchical schema extraction and cross-reference validation.',
      highlights: [
        'Hybrid layout-aware tokenization preserving visual coordinate geometry.',
        'Automated extraction of financial balance sheets directly into verified JSON/SQL schemas.',
        'Processes 100+ page enterprise reports in under 12 seconds.'
      ],
      technologies: ['PyTorch', 'FastAPI', 'Next.js', 'PostgreSQL', 'Docker'],
      demoUrl: 'https://demo.example.com/neuralparse',
      githubUrl: 'https://github.com/example/neuralparse',
      metrics: {
        accuracy: '99.1%',
        throughput: '12s/100pg',
        f1Score: '0.96'
      }
    },
    {
      id: 'proj-3',
      title: 'AuraDB — Distributed Hybrid Vector Engine',
      tagline: 'In-memory vector index combining HNSW graphs with transactional ACID storage.',
      category: 'Data Engineering',
      featured: true,
      problem: 'Managing independent relational databases alongside decoupled vector stores introduces network latency penalties, data drift, and synchronization failures under heavy concurrent writes.',
      solution: 'Architected a unified dual-engine storage layer supporting transactional metadata filtering alongside approximate nearest-neighbor vector search.',
      highlights: [
        'SIMD-accelerated cosine distance and dot-product calculations.',
        'Write-ahead log (WAL) ensuring zero data loss on node failure.',
        'Sub-10ms queries across 1,000,000 indexed 768-dimensional embeddings.'
      ],
      technologies: ['Go / Python', 'C++ bindings', 'RocksDB', 'gRPC', 'Docker'],
      demoUrl: 'https://demo.example.com/auradb',
      githubUrl: 'https://github.com/example/auradb',
      metrics: {
        indexSize: '1M Vectors',
        p99Latency: '8.4ms',
        throughput: '24k QPS'
      }
    },
    {
      id: 'proj-4',
      title: 'PulseGuard — Real-Time API Observability Mesh',
      tagline: 'Kernel-level eBPF telemetry collector and dynamic tracing dashboard for microservices.',
      category: 'Cloud & DevTools',
      featured: false,
      problem: 'Traditional application performance monitoring (APM) agents introduce intrusive CPU overhead and cannot inspect kernel-level TCP latency bottlenecks.',
      solution: 'Built a non-invasive telemetry daemon running eBPF probes with an ultra-responsive React/WebGL tracing canvas.',
      highlights: [
        'Sub-1% CPU runtime overhead under 100k requests/sec.',
        'Live topological dependency map rendering service bottlenecks in real time.'
      ],
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'eBPF / Go', 'ClickHouse'],
      demoUrl: 'https://demo.example.com/pulseguard',
      githubUrl: 'https://github.com/example/pulseguard',
      metrics: {
        overhead: '<1% CPU',
        fps: '60 FPS WebGL'
      }
    }
  ],

  experience: [
    {
      id: 'exp-1',
      role: 'Senior AI Systems Engineer / Software Architect',
      company: '[Company / Organization Name]',
      period: '2023 — Present',
      location: 'San Francisco, CA (Hybrid)',
      summary: 'Leading the architectural design and deployment of real-time enterprise AI platforms and autonomous agentic workflows.',
      contributions: [
        'Architected an enterprise RAG retrieval pipeline querying over 5M+ technical documents with sub-200ms latency.',
        'Engineered asynchronous microservices handling high-concurrency websocket streams for conversational AI tooling.',
        'Collaborated with cross-functional product and security teams to implement deterministic guardrails and PII masking.'
      ],
      technologies: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Redis', 'Docker', 'AWS']
    },
    {
      id: 'exp-2',
      role: 'Machine Learning & Full-Stack Developer',
      company: '[Previous Company / Tech Venture]',
      period: '2021 — 2023',
      location: 'New York, NY / Remote',
      summary: 'Developed predictive analytics microservices and modern analytical dashboards for high-growth SaaS clients.',
      contributions: [
        'Built predictive data pipelines serving real-time inferences with 99.9% uptime SLA.',
        'Spearheaded redesign of the developer console with React and Tailwind, improving task completion times by 35%.',
        'Configured end-to-end automated testing and containerized CI/CD deployment pipelines.'
      ],
      technologies: ['TypeScript', 'React', 'Node.js', 'PyTorch', 'Docker', 'Tailwind CSS']
    },
    {
      id: 'exp-3',
      role: 'Software Engineering Fellow / Research Intern',
      company: '[Lab / Institution / Tech Incubator]',
      period: '2020 — 2021',
      location: 'Campus / Remote',
      summary: 'Investigated computational intelligence algorithms and built prototype tooling for automated code analysis.',
      contributions: [
        'Authored exploratory benchmarks comparing neural transformer performance against traditional statistical baselines.',
        'Contributed to internal developer tooling and open-source documentation repositories.'
      ],
      technologies: ['Python', 'Git', 'Scikit-Learn', 'Flask', 'Linux']
    }
  ],

  education: [
    {
      id: 'edu-1',
      degree: 'Bachelor of Technology in Computer Science & Engineering',
      institution: '[Your University / Institute Name]',
      period: '2020 — 2024',
      location: '[City, Country]',
      honors: 'First Class with Distinction (GPA: 3.9/4.0 or equivalent)',
      coursework: [
        'Distributed Systems & Microservices',
        'Deep Learning & Machine Learning Foundations',
        'Advanced Data Structures & Algorithms',
        'Database Management & Distributed Schemas',
        'Computer Networks & Cryptographic Security'
      ],
      focus: 'Specialized in scalable software systems, statistical inference, and deep neural architectures.'
    }
  ],

  certifications: [
    {
      id: 'cert-1',
      name: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services (AWS)',
      issued: '2024',
      credentialId: 'AWS-SAA-884920',
      verifyUrl: 'https://aws.amazon.com/verification',
      badge: 'Cloud Architecture'
    },
    {
      id: 'cert-2',
      name: 'Deep Learning Specialization',
      issuer: 'DeepLearning.AI / Coursera',
      issued: '2023',
      credentialId: 'DLAI-DL-99412',
      verifyUrl: 'https://coursera.org/verify',
      badge: 'Machine Learning'
    },
    {
      id: 'cert-3',
      name: 'TensorFlow Developer Certificate',
      issuer: 'Google Developers',
      issued: '2023',
      credentialId: 'TF-DEV-55102',
      verifyUrl: 'https://tensorflow.org/certificate',
      badge: 'Deep Learning'
    }
  ]
};
