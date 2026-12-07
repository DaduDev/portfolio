export const PERSONAL_INFO = {
  name: "Shaik Dadapeer",
  handle: "dadudev",
  githubUsername: "DaduDev",
  avatarUrl: "/Screenshot%20(18).png",
  role: "Software & AI Systems Engineer",
  headline: "Engineering deterministic AI control planes, multi-agent systems, and high-throughput infrastructure.",
  bio: "Software Engineer at Capgemini based in Bangalore, focused on async MCP execution control planes, multi-agent Google ADK & A2A orchestration, deterministic Python analytics, and enterprise aerospace data pipelines.",
  email: "shaikdadapeer4488@gmail.com",
  phone: "+91-9100816600",
  location: "Bangalore, India",
  timezone: "Asia/Kolkata",
  resumeUrl: "/SHAIKDADAPEER.pdf",
  portfolioUrl: "https://dadudev.vercel.app/",
  education: {
    institution: "Rajeev Gandhi Memorial College of Engineering and Technology",
    shortName: "RGMCET",
    location: "Nandyal, AP",
    degree: "B.Tech in Computer Science & Engineering and Business Systems",
    graduation: "May 2025",
    gpa: "8.4"
  },
  socials: {
    github: "https://github.com/DaduDev",
    linkedin: "https://www.linkedin.com/in/dadapeer-shaik-762919273/",
    blog: "https://dadudev.hashnode.dev/",
    twitter: "https://x.com/Dadu_Dev_"
  },
  telemetryStats: [
    { label: "Gateway p50 Speedup", value: "14.7x", detail: "934ms → 63ms (k6 100-VU)" },
    { label: "Gateway p95 Speedup", value: "8.7x", detail: "3.10s → 355ms · 0% errors" },
    { label: "Multi-Agent System", value: "4 Agents", detail: "Google ADK · A2A · SSE" },
    { label: "F1 Dataset Scope", value: "1950–2024", detail: "Read-only DuckDB + FastF1" }
  ]
};

export const EXPERIENCES = [
  {
    id: "capgemini",
    company: "Capgemini",
    role: "Software Engineer",
    duration: "September 2025 – Present",
    location: "Bangalore, India",
    type: "Full-Time",
    active: true,
    summary: "Aerospace technical documentation & Siemens Teamcenter enterprise data engineering.",
    points: [
      "Perform legacy-to-Siemens Teamcenter data migrations for a global aerospace client's technical engine manuals, troubleshooting file-level ingestion failures and debugging custom Java programs and processing scripts.",
      "Support legacy manual build and rendering pipelines to output structured technical documentation for the client's web portal and offline storage distribution channels."
    ],
    tech: ["Java", "Siemens Teamcenter", "Data Migration", "Rendering Pipelines", "Enterprise Systems"]
  },
  {
    id: "cognizant",
    company: "Cognizant Technology Solutions",
    role: "Programmer Analyst Trainee",
    duration: "May 2025 – August 2025",
    location: "Chennai, India",
    type: "Trainee",
    active: false,
    summary: "Enterprise IT Service Management & ServiceNow platform administration.",
    points: [
      "Completed ITSM training and earned the ServiceNow Certified System Administrator credential."
    ],
    tech: ["ServiceNow CSA", "ITSM", "Workflow Automation"]
  }
];

export const FEATURED_PROJECTS = [
  {
    id: "agent-gate",
    index: "01",
    title: "Agent-Gate",
    subtitle: "Async MCP Tool-Execution Control Plane",
    status: "Flagship Systems",
    stack: ["Python 3.12+", "FastAPI", "PostgreSQL 16", "Redis 7 (Lua)", "OpenTelemetry", "k6"],
    github: "https://github.com/DaduDev/Agent-Gate",
    live: null,
    highlights: [
      "Built an async MCP tool-execution control plane in FastAPI enforcing deny-by-default RBAC, SSRF checks, PII audit redaction, and short-transaction PostgreSQL idempotency leases (ON CONFLICT DO NOTHING) committed outside downstream HTTP calls.",
      "Implemented single-roundtrip Redis Lua (EVALSHA) circuit breakers for integer micro-dollar budgets and SHA-256 loop detection with fail-closed write semantics, plus bounded write-stubbed shadow canary diffing (asyncio.Semaphore).",
      "Instrumented OpenTelemetry tracing and cut internal gateway overhead 14.7x at p50 (934ms → 63ms) and 8.7x at p95 (3.10s → 355ms) under 100-VU k6 load (0% errors) via DB/HTTP pool tuning, 5s TTL policy caching, and async SSRF fast-paths."
    ],
    benchmarks: [
      { metric: "p50 Latency", before: "934ms", after: "63ms", delta: "14.7x faster" },
      { metric: "p95 Latency", before: "3.10s", after: "355ms", delta: "8.7x faster" },
      { metric: "100-VU k6 Load", before: "Baseline", after: "0% errors", delta: "Fail-closed" }
    ],
    pipelineSteps: [
      {
        label: "01 / Policy & SSRF Guard",
        detail: "Deny-by-default RBAC, 5s TTL policy cache, async SSRF fast-paths, and PII audit redaction before dispatch."
      },
      {
        label: "02 / Redis Lua Circuit Breaker",
        detail: "Single-roundtrip EVALSHA enforces integer micro-dollar budgets and SHA-256 loop detection with fail-closed writes."
      },
      {
        label: "03 / PG Idempotency Lease",
        detail: "Short-transaction PostgreSQL leases (ON CONFLICT DO NOTHING) committed outside downstream HTTP execution."
      },
      {
        label: "04 / Canary & OTel Tracing",
        detail: "Bounded write-stubbed shadow canary diffing via asyncio.Semaphore with full OpenTelemetry span instrumentation."
      }
    ]
  },
  {
    id: "pitwall-ai",
    index: "02",
    title: "PitWallAI",
    subtitle: "Multi-Agent F1 Telemetry & Race Strategy Intelligence",
    status: "Live Production",
    stack: ["Google ADK", "Gemini", "FastAPI", "DuckDB", "React", "Docker", "Supabase"],
    github: "https://github.com/DaduDev/Pit_Wall_AI",
    live: "https://pit-wall-ai.onrender.com/",
    highlights: [
      "Architected a 4-agent Google ADK and A2A system (HistoricalSQLAgent, TelemetryAgent, ResearchAgent, PresentationAgent) using task delegation and SSE streaming to decouple historical SQL, F1 telemetry, web grounding, and declarative UI rendering.",
      "Avoided cross-agent payload serialization overhead via an in-process ArtifactStore, routing analytics through deterministic Python tools—read-only DuckDB SQL (1950–2024 F1 records), cached FastF1/OpenF1 streams, and a CircuitCornerEngine—to eliminate LLM calculation hallucinations.",
      "Deployed a containerized FastAPI backend paired with a React/Vite frontend, synchronized Plotly visualizations, and Supabase authentication."
    ],
    benchmarks: [
      { metric: "Architecture", before: "4 ADK Agents", after: "A2A + SSE", delta: "Zero serialization overhead" },
      { metric: "Data Engine", before: "1950–2024 F1", after: "DuckDB + FastF1", delta: "Deterministic SQL" },
      { metric: "Math Integrity", before: "LLM Guesswork", after: "Python Tools", delta: "Zero hallucinations" }
    ],
    pipelineSteps: [
      {
        label: "HistoricalSQLAgent",
        detail: "Executes read-only DuckDB SQL across 1950–2024 Formula 1 records without exposing raw math to the LLM."
      },
      {
        label: "TelemetryAgent",
        detail: "Streams cached FastF1/OpenF1 telemetry and computes deterministic apex metrics via CircuitCornerEngine."
      },
      {
        label: "ResearchAgent",
        detail: "Performs web grounding and race-context synthesis delegated over Google A2A protocol."
      },
      {
        label: "PresentationAgent",
        detail: "Reads shared objects via in-process ArtifactStore and streams declarative UI & synchronized Plotly charts over SSE."
      }
    ]
  }
];

export const PAST_PROJECTS = [
  {
    id: "techticket",
    title: "TechTicket",
    tagline: "High-Concurrency Distributed Event Booking System",
    description:
      "Architected a highly available online event booking platform powered by .NET Core microservices. Designed asynchronous order message queuing with RabbitMQ to handle surges in concurrent ticketing traffic without lock contention, paired with a responsive AngularJS client.",
    category: "Microservices",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80",
    tech: [".NET Core", "Microservices", "RabbitMQ", "AngularJS", "Azure", "Docker", "SQL Server"],
    github: "https://github.com/DaduDev",
    demo: null
  },
  {
    id: "carauction",
    title: "CarAuctionApp",
    tagline: "Real-Time Distributed Vehicle Auction & Bidding Platform",
    description:
      "Architected a distributed car auction platform utilizing a .NET Core microservices backend to effectively decouple vehicle search and live bidding domains. Integrated high-frequency real-time bid broadcasts via SignalR/gRPC with a modern ReactJS frontend.",
    category: "Full-Stack",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop&q=80",
    tech: [".NET Core", "ReactJS", "gRPC", "SignalR", "PostgreSQL", "Docker", "Tailwind CSS"],
    github: "https://github.com/DaduDev",
    demo: null
  },
  {
    id: "medpro",
    title: "MedPro: AI OCR & Medicine Recommender",
    tagline: "Peer-Reviewed Hybrid OCR & Pharmaceutical Recommendation System",
    description:
      "Built a Python and Flask-based hybrid recommendation system integrating computer vision OCR to extract handwritten and printed prescription text, matching active ingredients to suggest verified alternative medicines.",
    category: "AI & ML",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80",
    tech: ["Python", "Flask", "Tesseract OCR", "NLP", "Scikit-Learn", "React"],
    github: "https://github.com/DaduDev",
    demo: null,
    publicationBadge: "Published in Power System Technology (Mar 2025)"
  },
  {
    id: "feedback",
    title: "Feed-Back App",
    tagline: "Anonymous Social Feedback & Dynamic Message Link Engine",
    description:
      "Modern social platform allowing users to receive anonymous constructive messages and queries through a unique customized link.",
    category: "Full-Stack",
    image: "/feedbackApp.png",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "Vercel"],
    github: "https://github.com/DaduDev",
    demo: "https://feedbackapp-swart.vercel.app/"
  },
  {
    id: "quiz",
    title: "Interactive Quiz Engine",
    tagline: "Dynamic Cloud-Backed Assessment & Score Analytics System",
    description:
      "Interactive real-time quiz application loaded dynamically from Firebase with live score calculation, timer metrics, and performance review breakdown.",
    category: "Web Apps",
    image: "/quizApp.png",
    tech: ["ReactJS", "Firebase Firestore", "Tailwind CSS", "Vercel"],
    github: "https://github.com/DaduDev",
    demo: "https://quiz-app-phi-lovat.vercel.app/"
  },
  {
    id: "todo",
    title: "TaskFlow Organizer",
    tagline: "Minimalist High-Productivity Task Management Workspace",
    description:
      "Snappy, responsive task organization suite featuring atomic local state syncing, category filtering, and micro-interactions for daily developer productivity.",
    category: "Web Apps",
    image: "/todo.png",
    tech: ["ReactJS", "LocalStorage API", "Tailwind CSS", "Netlify"],
    github: "https://github.com/DaduDev",
    demo: "https://todoappbydadudev.netlify.app/"
  }
];

export const SKILL_GROUPS = [
  {
    id: "languages",
    index: "01",
    name: "Programming Languages",
    items: ["Python", "Java", "TypeScript", "C", "SQL"]
  },
  {
    id: "frameworks",
    index: "02",
    name: "Frameworks & Protocols",
    items: ["FastAPI", "Flask", "Google ADK", "A2A Protocol", "MCP", "SQLAlchemy", "React"]
  },
  {
    id: "data",
    index: "03",
    name: "Data & Observability",
    items: ["PostgreSQL", "Redis (Lua)", "DuckDB", "OpenTelemetry", "k6"]
  },
  {
    id: "cloud",
    index: "04",
    name: "Cloud & Tools",
    items: ["Docker", "Azure", "AWS", "GCP", "Git", "GitHub"]
  }
];

export const CERTIFICATIONS = [
  {
    id: "claude-architect",
    title: "Claude Certified Architect – Professional",
    issuer: "Anthropic",
    badge: "AI Architecture",
    description: "Validated expertise in designing production agentic architectures, MCP integrations, context engineering, and resilient Claude-powered systems.",
    verifyUrl: "https://www.credly.com/badges/10cedd05-2d60-4400-992e-5635f1d98019/public_url",
    verifyLabel: "Verify on Credly"
  },
  {
    id: "az-204",
    title: "Azure Developer Associate (AZ-204)",
    issuer: "Microsoft",
    badge: "Cloud Engineering",
    description: "Certified in building, deploying, and optimizing cloud-native compute, containerized services, storage, and security on Microsoft Azure.",
    verifyUrl: "https://learn.microsoft.com/api/credentials/share/en-us/DadapeerShaik-9903/EBBB58AABB08C64C?sharingId=D554B5F7CBB902A8",
    verifyLabel: "Verify on Microsoft Learn"
  },
  {
    id: "servicenow-csa",
    title: "ServiceNow Certified System Administrator",
    issuer: "ServiceNow",
    badge: "Enterprise ITSM",
    description: "Earned during Cognizant ITSM training covering platform configuration, workflow automation, and enterprise service management.",
    verifyUrl: null,
    verifyLabel: "Enterprise Credential"
  }
];
