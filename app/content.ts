/**
 * All of the site's copy lives here. Change text, swap projects or add a
 * video without touching the layout components.
 */

export const profile = {
  firstName: "Devansh",
  lastName: "Kumar",
  role: "DevOps & agentic AI engineer",
  location: "Frankfurt am Main",
  timeZone: "Europe/Berlin",
  email: "kumar.devansh.cse@gmail.com",
  github: "https://github.com/techikansh",
  githubHandle: "techikansh",
  linkedin: "https://www.linkedin.com/in/devansh-kumar-aa1588254/",
  /** Put a PDF in /public and set e.g. "/devansh-kumar-cv.pdf" to show a résumé link. */
  resumeUrl: null as string | null,
  /** Short line shown with the live dot in the header and contact section. */
  status: "DevOps Engineer at Capgemini",
  focus: ["Agentic AI", "Infrastructure as code", "Test automation"],
  /** Hero headline. Words wrapped in *asterisks* are set in italic accent. */
  headline: "I build *agentic AI* applications and automate the *infrastructure* they run on.",
  intro:
    "DevOps engineer at Capgemini (Sogeti) in Frankfurt. Right now that means a multi-agent requirements and test engineering app on LangGraph and MCP, and a test platform on STACKIT that proves infrastructure as code works, from OpenTofu to Ansible. Before that: CI/CD pipelines with GitHub Actions, Jenkins and Terraform on Azure.",
  /** Contact section blurb. */
  contactNote:
    "Want to talk about agents, pipelines or infrastructure as code? Write to me, in English or German.",
};

export type Assignment = {
  title: string;
  area: string;
  start: string; // MM/YYYY
  end: string; // MM/YYYY or "Today"
  summary: string;
  points: string[];
  tools: string[];
};

export type Role = {
  company: string;
  companyLong?: string;
  title: string;
  kind?: string;
  start: string; // MM/YYYY
  end: string; // MM/YYYY or "Today"
  summary?: string;
  points?: string[];
  tools?: string[];
  /** Client projects inside one employment, newest first. */
  assignments?: Assignment[];
};

export const experience: Role[] = [
  {
    company: "Capgemini",
    companyLong: "Market Unit Sogeti",
    title: "DevOps Engineer",
    start: "02/2026",
    end: "Today",
    assignments: [
      {
        title: "Agentic AI Engineer",
        area: "IT",
        start: "09/2026",
        end: "Today",
        summary:
          "An AI-powered requirements and test engineering app: multi-agent orchestration, Jira integration and automatic requirements-to-test traceability.",
        points: [
          "Designed a multi-agent architecture with LangChain and LangGraph, with LLMs via OpenRouter.",
          "Built specialised agents for requirements refinement, acceptance criteria, test case generation and test coverage analysis.",
          "Orchestrated agentic workflows with shared state, conditional routing and iterative refinement loops.",
          "Added human-in-the-loop approval for AI-generated artefacts and for every change written back to Jira.",
          "Integrated Jira through the official Atlassian MCP server, over Streamable HTTP with API token auth.",
          "Built the Python/FastAPI backend with REST endpoints and structured AI output using Pydantic.",
          "Built a React frontend for the Jira backlog, agent interactions and requirements-to-test traceability.",
          "Persisted agent state, conversation history and generated artefacts in PostgreSQL.",
          "Containerised the application with Docker for consistent deployments across environments.",
        ],
        tools: [
          "Python",
          "FastAPI",
          "LangGraph",
          "LangChain",
          "MCP",
          "OpenRouter",
          "Pydantic",
          "PostgreSQL",
          "Docker",
          "Jira",
          "React",
        ],
      },
      {
        title: "Platform Test Automation Engineer",
        area: "Public sector",
        start: "04/2026",
        end: "Today",
        summary:
          "Built and run a test platform on STACKIT that validates infrastructure automation, from provisioning Linux and Windows VMs to proving they work as configured after deployment.",
        points: [
          "Set up the test platform end to end: cloud environment, GitLab repositories and separate environments for development, testing and production.",
          "Provisioned Ubuntu, Rocky Linux, RHEL and Windows VMs with OpenTofu, including network interfaces, private IPs and security groups.",
          "Wrote unit tests for OpenTofu and Terraform modules and Molecule tests for shared Ansible roles.",
          "Validated VMs after provisioning: connectivity to patch management (Foreman, WSUS) and NTP, and block storage mounted correctly before and after a reboot.",
          "Tested Privileged Access Management by comparing each user's effective permissions with the access configured at provisioning.",
          "Rolled out and validated releases of an internal Ansible collection on Linux and Windows, checking that security and observability agents logged events and ran scans.",
          "Benchmarked endpoint security agents on CPU, memory and disk, including during full malware scans under different policies.",
          "Verified with the monitoring team that the OpenTelemetry Collector worked and telemetry reached Grafana.",
          "Traced failed Ansible role installs (firewalls, certificates, agents) to root causes and shared fixes with code owners.",
          "Helped shape the platform-wide test strategy for IaC, CI/CD, monitoring, restart resilience, security and VM performance.",
          "Documented test runs, release rollouts and workarounds for future troubleshooting.",
        ],
        tools: [
          "OpenTofu",
          "Terraform",
          "Ansible",
          "Molecule",
          "GitLab CI/CD",
          "STACKIT",
          "Bash",
          "PowerShell",
          "RHEL",
          "Rocky Linux",
          "Ubuntu",
          "Windows",
          "Foreman",
          "WSUS",
          "OpenTelemetry",
          "Grafana",
          "Nessus",
          "Trend Micro Deep Security",
        ],
      },
      {
        title: "DevOps Engineer",
        area: "IT",
        start: "02/2026",
        end: "03/2026",
        summary:
          "A team project building a CI/CD pipeline with a strong focus on infrastructure as code.",
        points: [
          "Built a CI/CD pipeline as an agile team with Docker, Jenkins, Azure Functions and a Raspberry Pi.",
          "Ran CI in GitHub Actions on every commit: unit tests, Bruno API tests, dependency vulnerability audits and artefact packaging.",
          "Provisioned the resource group, storage account and Function App with Terraform as part of the Jenkins CD pipeline.",
          "Improved observability with Azure Application Insights and centralised container logs.",
        ],
        tools: ["GitHub Actions", "Jenkins", "Docker", "Terraform", "Azure Functions", "Application Insights", "Bruno"],
      },
    ],
  },
  {
    company: "Frankfurt UAS",
    companyLong: "Frankfurt University of Applied Sciences",
    title: "Software Developer",
    start: "12/2024",
    end: "03/2025",
    summary:
      "Built a multilingual real-time chat with automatic translation and LLM integration, front to back.",
    points: [
      "Built a translation pipeline on the DeepL API, with LLMs (Gemini, Llama) to improve translation quality.",
      "Implemented real-time messaging with Socket.IO: one-to-one and group chats, online status, read receipts and message deletion.",
      "Added a toggle to switch between the original and the translated message.",
      "Built the Node.js/Express backend with REST endpoints and WebSocket handling, storing chats and metadata in MongoDB.",
      "Implemented authentication, registration, contact management and group administration.",
      "Used Firebase Storage for file uploads and avatars, and built the frontend in React and Tailwind CSS.",
    ],
    tools: ["Node.js", "Express", "Socket.IO", "DeepL", "Gemini", "Llama", "MongoDB", "Firebase", "React"],
  },
  {
    company: "KfW",
    title: "Software Developer & Tester",
    kind: "Intern & Working Student",
    start: "08/2023",
    end: "07/2024",
    summary: "Built secure REST APIs to replace Logic Apps, tested applications and automated SharePoint.",
    points: [
      "Designed and built a complete REST API in C# with JWT authentication, full CRUD and an optimised service layer.",
      "Wrote PowerShell scripts that automate SharePoint processes and file operations, such as data sync and encryption.",
      "Used asynchrony and paging to keep large datasets fast.",
      "Wrote and ran HP ALM test cases during release preparation.",
      "Gathered requirements with business units and turned them into technical solutions.",
      "Fixed frontend bugs and covered them with unit tests, and reviewed code for quality.",
      "Documented architecture and test processes for traceability and release quality.",
    ],
    tools: ["C#", ".NET", "PowerShell", "SharePoint", "REST", "JWT", "HP ALM", "Azure DevOps", "Postman", "Jira", "Scrum"],
  },
  {
    company: "TCS",
    companyLong: "Tata Consultancy Services",
    title: "Desktop Administrator",
    kind: "Working Student",
    start: "12/2022",
    end: "06/2023",
    summary: "Maintained Windows and Linux systems and resolved IT support tickets.",
    points: [
      "Installed, configured and maintained hardware and software, including operating systems, networks and peripherals.",
      "Diagnosed and resolved technical issues and handled support requests.",
      "Advised employees on IT questions.",
    ],
    tools: ["Windows", "Linux", "PowerShell", "Python", "Troubleshooting"],
  },
];

/**
 * Project media:
 * - { kind: "video", src: "/videos/ai-tracer.mp4", poster: "/videos/ai-tracer.jpg" }
 * - { kind: "image", src: "/shots/ai-tracer.png", alt: "…" }
 * - { kind: "illustration", name: "agents" | "pipeline" | "chat" | "kanban" | "realestate" | "api" }
 */
export type IllustrationName = "agents" | "pipeline" | "chat" | "kanban" | "realestate" | "api";

export type ProjectMedia =
  | { kind: "video"; src: string; poster?: string }
  | { kind: "image"; src: string; alt: string }
  | { kind: "illustration"; name: IllustrationName };

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  status?: string;
  lede: string;
  description: string;
  features: string[];
  stack: string[];
  code?: string;
  live?: string;
  media: ProjectMedia;
  caption: string;
};

export const projects: Project[] = [
  {
    slug: "ai-tracer",
    title: "AI-Tracer",
    kicker: "Agentic AI",
    status: "In progress",
    lede: "Multi-agent requirements and test engineering for Jira, with a human signing off every step.",
    description:
      "Reads tickets from Jira through the Atlassian MCP server, then runs three agents in a LangGraph workflow: one refines requirements and acceptance criteria, one writes manual test cases mapped to them, one hunts for gaps. The graph pauses for review after each step and loops back on feedback.",
    features: [
      "LangGraph state graph with conditional routing and revise loops",
      "Human-in-the-loop interrupts: approve, revise or reject at every stage",
      "Gap analysis that sends work back to the requirements or test agent",
      "Jira via the Atlassian MCP server over Streamable HTTP",
      "Structured agent output with Pydantic, models via OpenRouter",
    ],
    stack: ["Python", "LangGraph", "LangChain", "MCP", "FastAPI", "Pydantic", "OpenRouter"],
    code: "https://github.com/techikansh/ai-tracer-backend",
    media: { kind: "illustration", name: "agents" },
    caption: "Three agents, three human checkpoints",
  },
  {
    slug: "pokedelivery",
    title: "PokéDelivery",
    kicker: "CI/CD · team project",
    lede: "A small serverless API with a complete delivery pipeline around it, from ARM64 CI to a Jenkins deploy on Azure.",
    description:
      "Built as a team in a DevOps bootcamp. The Azure Function looks up a Pokémon and its favourite sushi; the real work is everything around it: CI on two architectures, Jenkins in Docker on a Raspberry Pi, role-based access and a monitored deployment.",
    features: [
      "GitHub Actions matrix on x86 and ARM64 runners",
      "Unit tests, Bruno API tests and npm audit on every push",
      "Jenkins controller and agents in Docker, configured as code",
      "Role-based Jenkins access: managers read, developers administer",
      "CD to Azure Functions with Application Insights wired in",
    ],
    stack: ["GitHub Actions", "Jenkins", "Docker", "Azure Functions", "Bruno", "Node.js"],
    code: "https://github.com/techikansh/PokeDelivery",
    media: { kind: "illustration", name: "pipeline" },
    caption: "Push, test twice, deploy once",
  },
  {
    slug: "multilingual-chat",
    title: "Multilingual Chat",
    kicker: "LLM translation",
    lede: "A real-time chat that translates every message into the reader's language as it arrives.",
    description:
      "Detects the language of each message and translates it with DeepL, using LLMs to improve the result. The original is one tap away. One-to-one and group chats, file sharing and read receipts included.",
    features: [
      "Translation pipeline on DeepL with Gemini and Llama",
      "WebSocket messaging with Socket.IO",
      "Direct and group chats with admin controls",
      "File sharing and read receipts",
      "Presence and typing indicators",
    ],
    stack: ["Node.js", "Socket.IO", "DeepL", "Gemini", "Llama", "MongoDB"],
    code: "https://github.com/techikansh/Mehrsprachige-Chat-App",
    media: { kind: "illustration", name: "chat" },
    caption: "Written in German, read in English",
  },
];

/** Older builds, listed compactly below the featured projects. */
export type EarlierProject = {
  title: string;
  summary: string;
  stack: string[];
  code?: string;
  live?: string;
};

export const earlierProjects: EarlierProject[] = [
  {
    title: "ProjectFlow",
    summary: "Kanban and project management with role-based access and charts.",
    stack: ["Java", "Spring Boot", "React", "MySQL"],
    code: "https://github.com/techikansh/Project-Management-System-API",
    live: "https://kanban-board-opal-three.vercel.app/",
  },
  {
    title: "Real Estate Platform",
    summary: "Property marketplace with search, filters, photo uploads and OAuth sign-in.",
    stack: ["Node.js", "Express", "MongoDB", "Firebase"],
    code: "https://github.com/techikansh/Real-Estate-Marketplace",
    live: "https://real-estate-marketplace-client.onrender.com/",
  },
  {
    title: "Blogging API",
    summary: "Layered REST API for posts and comments with validation and error handling.",
    stack: ["Java", "Spring Boot 3", "MySQL", "JPA"],
    code: "https://github.com/techikansh/Blogging.App.API",
  },
];

/** `id: "languages"` marks the spoken-languages group (shown in the hero, not counted as tools). */
export const toolbox: { group: string; id?: "languages"; items: string[] }[] = [
  {
    group: "Agentic AI",
    items: [
      "LangGraph",
      "LangChain",
      "Model Context Protocol",
      "Multi-agent systems",
      "Human-in-the-loop",
      "OpenRouter",
      "Pydantic",
      "LLM APIs (Gemini, Llama)",
      "DeepL API",
    ],
  },
  {
    group: "CI/CD",
    items: ["GitHub Actions", "GitLab CI/CD", "Jenkins", "Docker", "Bruno", "Molecule"],
  },
  {
    group: "Cloud & IaC",
    items: ["Terraform", "OpenTofu", "Ansible", "STACKIT", "Azure (Functions, App Insights)"],
  },
  {
    group: "Systems & ops",
    items: [
      "Linux (Ubuntu, RHEL, Rocky)",
      "Windows",
      "Bash",
      "PowerShell",
      "OpenTelemetry",
      "Grafana",
      "Foreman",
      "WSUS",
      "Nessus",
    ],
  },
  {
    group: "Code & data",
    items: ["Python (FastAPI)", "Node.js (Express)", "C# (.NET)", "Java", "PostgreSQL", "MongoDB", "MySQL", "React"],
  },
  {
    group: "Ways of working",
    items: ["Scrum", "Jira", "Confluence", "Git", "Code review", "Cursor", "Claude"],
  },
  { group: "Languages", id: "languages", items: ["German (C1)", "English (C1)"] },
];

export type EducationItem = {
  start: string;
  end: string;
  title: string;
  school: string;
  note?: string;
  detail: string;
};

export const education: EducationItem[] = [
  {
    start: "03/2021",
    end: "04/2025",
    title: "B.Sc. Informatik",
    school: "Frankfurt University of Applied Sciences",
    note: "Grade 1.6",
    detail: "Computer science with a focus on software development and system architecture.",
  },
  {
    start: "10/2020",
    end: "02/2021",
    title: "Bridging semester, Informatik",
    school: "Darmstadt University of Applied Sciences",
    detail: "A semester of computer science to prepare for the full degree.",
  },
  {
    start: "08/2019",
    end: "07/2020",
    title: "Studienkolleg (T-Kurs)",
    school: "Hochschule Anhalt, Köthen",
    detail: "Technical foundation year in mathematics, physics and computer science.",
  },
  {
    start: "01/2019",
    end: "07/2019",
    title: "Intensive German",
    school: "F+U Academy of Languages, Heidelberg",
    note: "C1",
    detail: "Full-time German course, finished at C1.",
  },
];

export type ToolGroup = (typeof toolbox)[number];

/** Everything one language version of the page needs. */
export type Content = {
  profile: typeof profile;
  experience: Role[];
  projects: Project[];
  earlierProjects: EarlierProject[];
  toolbox: ToolGroup[];
  education: EducationItem[];
};

export const content: Content = { profile, experience, projects, earlierProjects, toolbox, education };
