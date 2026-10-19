export const PERSONAL_INFO = {
  name: "Shaik Dadapeer",
  nickname: "Dadu",
  title: "Software Engineer & Distributed Systems Architect",
  roles: [
    "Software Engineer @ Capgemini",
    ".NET Core & Microservices Architect",
    "Azure & Cloud Solutions Specialist",
    "Full-Stack & React / Next.js Developer",
    "Generative AI & OCR Researcher"
  ],
  bio: "Hi! I am a Software Engineer at Capgemini specializing in high-throughput distributed systems, .NET Core microservices, asynchronous pipelines (RabbitMQ, gRPC), and modern frontend architectures with React, Next.js, and AngularJS. Passionate about decoupling complex enterprise systems, cloud-native deployments on Azure/AWS, and pushing the boundaries of AI-driven applications.",
  email: "shaikdadapeer4488@gmail.com",
  phone: "+91-9100816600",
  location: "Bangalore, India",
  college: "Rajeev Gandhi Memorial College of Engineering and Technology (RGMCET)",
  degree: "B.Tech in Computer Science & Engineering and Business Systems",
  gpa: "8.3 / 10",
  graduation: "May 2025",
  resumeUrl: "/SHAIKDADAPEER.pdf",
  socials: {
    github: "https://github.com/DaduDev",
    linkedin: "https://www.linkedin.com/in/dadapeer-shaik-762919273/",
    twitter: "https://x.com/Dadu_Dev_",
    blog: "https://dadudev.hashnode.dev/"
  },
  stats: [
    { label: "Years of Experience", value: "2+" },
    { label: "Industry Certifications", value: "9" },
    { label: "Research Publications", value: "1" },
    { label: "Core Tech Stacks", value: "15+" }
  ]
};

export const EXPERIENCES = [
  {
    company: "Capgemini",
    role: "Software Engineer",
    duration: "September 2025 - Present",
    location: "Bangalore, India",
    type: "Full-Time",
    badge: "Current Role",
    color: "from-blue-500 to-cyan-400",
    points: [
      "Engineered and maintained distributed enterprise platforms using .NET Core, successfully decoupling complex business logic into scalable, highly available microservices.",
      "Designed low-latency, asynchronous data pipelines utilizing RabbitMQ and gRPC, optimizing inter-service communication and ensuring high system throughput for concurrent processes.",
      "Developed and deployed end-to-end full-stack features, integrating robust backend APIs with dynamic AngularJS client interfaces and managing cloud infrastructure via Azure."
    ],
    tech: [".NET Core", "Microservices", "RabbitMQ", "gRPC", "Azure", "AngularJS", "Docker", "REST APIs"]
  },
  {
    company: "Cognizant Technology Solutions",
    role: "Programmer Analyst Trainee",
    duration: "May 2025 - August 2025",
    location: "Chennai, India",
    type: "Internship / Trainee",
    badge: "Enterprise Training",
    color: "from-emerald-400 to-teal-600",
    points: [
      "Streamlined enterprise application workflows by earning the ServiceNow Certified System Administrator (CSA) credential.",
      "Mastered core IT Service Management (ITSM) architectures and application development lifecycles to support scalable enterprise software delivery.",
      "Collaborated with cross-functional global teams on standardizing enterprise workflows, automated incident lifecycles, and configuration management."
    ],
    tech: ["ServiceNow", "ITSM", "JavaScript", "Enterprise Architecture", "Workflow Automation"]
  },
  {
    company: "Rajeev Gandhi Memorial College of Engg & Tech",
    role: "B.Tech in Computer Science & Engineering (Business Systems)",
    duration: "2021 - May 2025",
    location: "Nandyal, AP, India",
    type: "Education",
    badge: "GPA: 8.3 / 10",
    color: "from-purple-500 to-pink-500",
    points: [
      "Graduated with distinction (8.3 GPA) in Computer Science & Engineering with Business Systems.",
      "Conducted research on hybrid recommendation engines and OCR, leading to a peer-reviewed publication in Power System Technology.",
      "Led technical project teams, competitive coding events, and open-source software workshops."
    ],
    tech: ["Algorithms", "Data Structures", "Distributed Systems", "Cloud Computing", "AI/ML"]
  }
];

export const PROJECTS = [
  {
    id: "techticket",
    title: "TechTicket",
    tagline: "High-Concurrency Distributed Event Booking System",
    description: "Architected a highly available online event booking platform powered by .NET Core microservices. Designed asynchronous order message queuing with RabbitMQ to handle surges in concurrent ticketing traffic without lock contention, paired with a responsive AngularJS client.",
    category: "Microservices",
    featured: true,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80",
    tech: [".NET Core", "Microservices", "RabbitMQ", "AngularJS", "Azure", "Docker", "SQL Server"],
    architecture: {
      overview: "Decoupled Event Catalog, Reservation Engine, and Payment Gateway into independent microservices.",
      keyHighlight: "Handles 10,000+ concurrent reservation requests with zero ticket overselling via distributed lock queues in RabbitMQ.",
      interService: "gRPC and RabbitMQ Pub/Sub for sub-millisecond asynchronous messaging."
    },
    github: "https://github.com/DaduDev",
    demo: "https://github.com/DaduDev"
  },
  {
    id: "carauction",
    title: "CarAuctionApp",
    tagline: "Real-Time Distributed Vehicle Auction & Bidding Platform",
    description: "Architected a distributed car auction platform utilizing a .NET Core microservices backend to effectively decouple vehicle search and live bidding domains. Integrated high-frequency real-time bid broadcasts with a modern ReactJS frontend.",
    category: "Full-Stack",
    featured: true,
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop&q=80",
    tech: [".NET Core", "ReactJS", "gRPC", "SignalR", "PostgreSQL", "Docker", "Tailwind CSS"],
    architecture: {
      overview: "Search service indexed in PostgreSQL; Bidding engine operates with in-memory state and gRPC replication.",
      keyHighlight: "Ultra-low-latency bid broadcasts via WebSockets/SignalR with millisecond synchronization across all bidding participants.",
      interService: "gRPC endpoints ensure instant communication between the Auction manager and Bid evaluation services."
    },
    github: "https://github.com/DaduDev",
    demo: "https://github.com/DaduDev"
  },
  {
    id: "medpro",
    title: "MedPro: AI OCR & Medicine Recommender",
    tagline: "Peer-Reviewed Hybrid OCR & Pharmaceutical Recommendation System",
    description: "Built a Python and Flask-based hybrid recommendation system integrating advanced computer vision OCR to extract handwritten and printed prescription text, matching active ingredients to suggest verified alternative medicines.",
    category: "AI & ML",
    featured: true,
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80",
    tech: ["Python", "Flask", "Tesseract OCR", "NLP", "Machine Learning", "Scikit-Learn", "React"],
    architecture: {
      overview: "Image pre-processing pipeline (binarization, skew correction) -> OCR text extraction -> Chemical compound fuzzy matching -> Hybrid recommender engine.",
      keyHighlight: "Peer-reviewed and published in Power System Technology (March 2025).",
      interService: "Flask REST API communicating with React UI client for rapid scanning and medicine comparison."
    },
    github: "https://github.com/DaduDev",
    demo: "https://github.com/DaduDev",
    publicationBadge: "Published in Power System Technology (2025)"
  },
  {
    id: "feedback",
    title: "Feed-Back App",
    tagline: "Anonymous Social Feedback & Dynamic Message Link Engine",
    description: "Modern, engaging social platform that allows users to receive anonymous constructive messages and queries through a unique customized link.",
    category: "Full-Stack",
    featured: false,
    image: "/feedbackApp.png",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "Vercel"],
    github: "https://github.com/DaduDev",
    demo: "https://feedbackapp-swart.vercel.app/"
  },
  {
    id: "quiz",
    title: "Interactive Quiz Engine",
    tagline: "Dynamic Cloud-Backed Assessment & Score Analytics System",
    description: "Interactive real-time quiz application loaded dynamically from Firebase with live score calculating, timer metrics, and performance review breakdown.",
    category: "Web Apps",
    featured: false,
    image: "/quizApp.png",
    tech: ["ReactJS", "Firebase Firestore", "Tailwind CSS", "Vercel"],
    github: "https://github.com/DaduDev",
    demo: "https://quiz-app-phi-lovat.vercel.app/"
  },
  {
    id: "todo",
    title: "TaskFlow Organizer",
    tagline: "Minimalist High-Productivity Task Management Workspace",
    description: "Snappy, responsive task organization suite featuring atomic local state syncing, category filtering, and micro-interactions for daily developer productivity.",
    category: "Web Apps",
    featured: false,
    image: "/todo.png",
    tech: ["ReactJS", "LocalStorage API", "Tailwind CSS", "Netlify"],
    github: "https://github.com/DaduDev",
    demo: "https://todoappbydadudev.netlify.app/"
  }
];

export const SKILL_CATEGORIES = [
  {
    name: "Languages",
    icon: "code",
    skills: [
      { name: "C#", level: 92, icon: "SiCsharp", color: "#239120" },
      { name: "Java", level: 85, icon: "FaJava", color: "#007396" },
      { name: "Python", level: 90, icon: "SiPython", color: "#3776AB" },
      { name: "JavaScript (ES6+)", level: 94, icon: "SiJavascript", color: "#F7DF1E" },
      { name: "TypeScript", level: 88, icon: "SiTypescript", color: "#3178C6" },
      { name: "C", level: 80, icon: "SiC", color: "#A8B9CC" }
    ]
  },
  {
    name: "Backend & Microservices",
    icon: "server",
    skills: [
      { name: ".NET Core", level: 94, icon: "SiDotnet", color: "#512BD4" },
      { name: "Microservices Architecture", level: 92, icon: "FaNetworkWired", color: "#00f2fe" },
      { name: "RabbitMQ", level: 88, icon: "SiRabbitmq", color: "#FF6600" },
      { name: "gRPC", level: 86, icon: "SiGrpc", color: "#244c5a" },
      { name: "Spring Boot", level: 80, icon: "SiSpringboot", color: "#6DB33F" },
      { name: "RESTful APIs", level: 95, icon: "TbApi", color: "#10b981" },
      { name: "API Gateways & Eureka", level: 85, icon: "BiServer", color: "#8b5cf6" }
    ]
  },
  {
    name: "Cloud & DevOps",
    icon: "cloud",
    skills: [
      { name: "Microsoft Azure", level: 90, icon: "VscAzure", color: "#0078D4" },
      { name: "AWS Cloud", level: 82, icon: "FaAws", color: "#FF9900" },
      { name: "Docker", level: 88, icon: "SiDocker", color: "#2496ED" },
      { name: "Kubernetes", level: 78, icon: "SiKubernetes", color: "#326CE5" },
      { name: "Git & GitHub", level: 95, icon: "FaGithub", color: "#F05032" },
      { name: "CI / CD Pipelines", level: 84, icon: "VscGitPullRequest", color: "#00f2fe" }
    ]
  },
  {
    name: "Frontend & UI",
    icon: "layout",
    skills: [
      { name: "ReactJS", level: 92, icon: "FaReact", color: "#61DAFB" },
      { name: "Next.js", level: 86, icon: "SiNextdotjs", color: "#ffffff" },
      { name: "AngularJS", level: 85, icon: "SiAngular", color: "#DD0031" },
      { name: "Tailwind CSS", level: 95, icon: "SiTailwindcss", color: "#06B6D4" },
      { name: "HTML5 & CSS3", level: 96, icon: "FaHtml5", color: "#E34F26" },
      { name: "Framer Motion", level: 88, icon: "SiFramer", color: "#0055FF" }
    ]
  },
  {
    name: "Databases & Storage",
    icon: "database",
    skills: [
      { name: "PostgreSQL", level: 88, icon: "SiPostgresql", color: "#4169E1" },
      { name: "MySQL", level: 90, icon: "SiMysql", color: "#4479A1" },
      { name: "MongoDB", level: 86, icon: "SiMongodb", color: "#47A248" },
      { name: "Firebase / Firestore", level: 85, icon: "SiFirebase", color: "#FFCA28" }
    ]
  },
  {
    name: "AI, Data & Enterprise",
    icon: "cpu",
    skills: [
      { name: "Generative AI", level: 90, icon: "RiSparklingFill", color: "#8b5cf6" },
      { name: "ServiceNow (CSA & ITSM)", level: 88, icon: "SiServicenow", color: "#81B5A1" },
      { name: "OCR & Computer Vision", level: 86, icon: "BiScan", color: "#00f2fe" },
      { name: "Tableau", level: 80, icon: "SiTableau", color: "#E97627" },
      { name: "CS50x Computer Science", level: 95, icon: "FaGraduationCap", color: "#C90000" }
    ]
  }
];

export const CERTIFICATIONS = [
  {
    id: "az-204",
    title: "Azure Developer Associate (AZ-204)",
    issuer: "Microsoft",
    category: "Cloud",
    icon: "azure",
    glowColor: "from-blue-600 to-cyan-500",
    skillsLearned: "Cloud Apps, Azure Functions, Containers, Cosmos DB, Azure Storage, Security",
    verifyUrl: "https://learn.microsoft.com/en-us/credentials/certifications/azure-developer/"
  },
  {
    id: "aws-consultant",
    title: "AWS Cloud Technology Consultant",
    issuer: "Amazon Web Services",
    category: "Cloud",
    icon: "aws",
    glowColor: "from-amber-500 to-orange-600",
    skillsLearned: "AWS Architecture, IAM, EC2, S3, RDS, Serverless, Cloud Economics",
    verifyUrl: "https://aws.amazon.com/certification/"
  },
  {
    id: "az-900",
    title: "Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    category: "Cloud",
    icon: "azure",
    glowColor: "from-blue-500 to-sky-400",
    skillsLearned: "Core Azure Services, Cloud Concepts, Governance, Security & Pricing",
    verifyUrl: "https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/"
  },
  {
    id: "google-genai",
    title: "Google Generative AI Leader",
    issuer: "Google Cloud",
    category: "AI & ML",
    icon: "google",
    glowColor: "from-emerald-400 to-blue-500",
    skillsLearned: "Generative AI Strategy, Foundation Models, LLM Orchestration, Responsible AI",
    verifyUrl: "https://cloud.google.com/"
  },
  {
    id: "ai-900",
    title: "Azure AI Fundamentals (AI-900)",
    issuer: "Microsoft",
    category: "AI & ML",
    icon: "azure",
    glowColor: "from-indigo-500 to-purple-500",
    skillsLearned: "Computer Vision, Natural Language Processing, Conversational AI, Azure Cognitive Services",
    verifyUrl: "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-fundamentals/"
  },
  {
    id: "claude-associate",
    title: "Claude Certified Associate – Foundations",
    issuer: "Anthropic",
    category: "AI & ML",
    icon: "anthropic",
    glowColor: "from-amber-600 to-red-500",
    skillsLearned: "Prompt Engineering, Claude Architecture, Context Windows, System Instructions",
    verifyUrl: "https://anthropic.com/"
  },
  {
    id: "claude-dev",
    title: "Claude Certified Developer – Foundations",
    issuer: "Anthropic",
    category: "AI & ML",
    icon: "anthropic",
    glowColor: "from-orange-500 to-rose-600",
    skillsLearned: "Tool Calling, Anthropic API, Agentic Workflows, Vision & Multimodal Integration",
    verifyUrl: "https://anthropic.com/"
  },
  {
    id: "servicenow-csa",
    title: "ServiceNow System Administrator (CSA)",
    issuer: "ServiceNow",
    category: "Enterprise Systems",
    icon: "servicenow",
    glowColor: "from-teal-500 to-emerald-600",
    skillsLearned: "ITSM Architectures, Workflow Automation, CMDB, User Administration, Scripting",
    verifyUrl: "https://www.servicenow.com/"
  },
  {
    id: "cs50x",
    title: "CS50x: Computer Science",
    issuer: "Harvard University",
    category: "Fundamentals",
    icon: "harvard",
    glowColor: "from-rose-600 to-red-700",
    skillsLearned: "C, Memory Management, Data Structures, Algorithms, Python, SQL, Web Programming",
    verifyUrl: "https://cs50.harvard.edu/"
  }
];

export const PUBLICATIONS = [
  {
    title: "MedPro: A Hybrid Recommendation System with Advanced OCR for Medical Applications",
    journal: "Power System Technology",
    date: "March 2025",
    type: "Peer-Reviewed Journal Publication",
    abstract: "Presents a novel hybrid recommendation system coupled with high-precision optical character recognition (OCR) pipeline that processes printed and handwritten medical prescriptions, disambiguates active pharmaceutical compounds, and recommends safe, bio-equivalent alternatives.",
    keywords: ["Optical Character Recognition", "Hybrid Recommendation", "Machine Learning", "Health Tech", "Computer Vision"],
    link: "https://github.com/DaduDev"
  }
];

export const EMAIL_JS_SERVICE_ID = process.env.REACT_APP_EMAIL_JS_SERVICE_ID || "service_default";
export const EMAIL_JS_TEMPLATE_ID = process.env.REACT_APP_EMAIL_JS_TEMPLATE_ID || "template_default";
export const EMAIL_JS_PUBLIC_KEY = process.env.REACT_APP_EMAIL_JS_PUBLIC_KEY || "key_default";
