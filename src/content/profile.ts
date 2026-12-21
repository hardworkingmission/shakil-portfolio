export const profile = {
  name: "Shakil Shaikh",
  title: "Full Stack Software Engineer",
  specialization: "Backend, IAM & CIAM",
  experience: "6+ years",
  headline: ["Building Scalable,", "Secure and", "Intelligent Software."],
  summary:
    "I build backend services, enterprise identity workflows and full-stack applications. My experience spans Java and Spring Boot, distributed services, identity orchestration and React.",
  location: "Dhaka, Bangladesh",
  markets: "USA, Australia, Canada, Europe and global remote teams",
  availability: null as string | null,
  github: "https://github.com/hardworkingmission",
  linkedin: "https://www.linkedin.com/in/shaikh-shakil/",
  resume: "/resume/shakil-shaikh-resume.pdf",
};

export const biography = [
  "I’m a software engineer with more than six years of technology experience. My work spans full-stack delivery, backend engineering and identity and access management.",
  "I’ve built authentication and account lifecycle workflows, helped move enterprise integrations to distributed services and developed React interfaces for managing those integrations.",
  "I’m interested in backend, full-stack and IAM roles where I can work across system design and implementation, with remote teams and clients.",
];

export const philosophy = [
  {
    icon: "code",
    title: "Clarity Over Cleverness",
    description:
      "Use explicit interfaces and document the trade-offs that future maintainers will need to understand.",
  },
  {
    icon: "shield",
    title: "Security as a Boundary",
    description:
      "Define who can perform each operation and how access changes throughout the account lifecycle.",
  },
  {
    icon: "activity",
    title: "Observability First",
    description:
      "Make failures diagnosable with monitoring that reflects how the system actually behaves.",
  },
] as const;

export const experience = [
  {
    role: "IAM Engineer",
    employer: "Virgin Australia",
    location: "Remote · Contract through K53 Technology Solution",
    dates: "April 2026 – Present",
    contributions: [
      "Develop and maintain REST APIs for authentication and account lifecycle operations.",
      "Develop identity orchestration workflows in PingOne DaVinci.",
      "Troubleshoot authentication, workflow and API integration issues.",
    ],
    stack: ["PingOne DaVinci", "REST APIs", "IAM"],
  },
  {
    role: "Software Engineer",
    employer: "K53 Technology Solution",
    location: "Remote",
    dates: "December 2022 – April 2026",
    contributions: [
      "Developed backend services and REST APIs for a platform integrating six external business systems.",
      "Contributed to the migration from a monolith to microservices and established asynchronous messaging with RabbitMQ.",
      "Built React interfaces for managing integrations and implemented identity and monitoring using Keycloak, Grafana and Prometheus.",
    ],
    stack: ["React", "RabbitMQ", "Keycloak", "Grafana", "Prometheus"],
  },
  {
    role: "Technical Support Engineer",
    employer: "Semion Limited",
    location: "Dhaka, Bangladesh",
    dates: "December 2019 – April 2022",
    contributions: [
      "Installed and troubleshot software and provided networking and help desk support.",
    ],
    stack: [],
  },
  {
    role: "Software Developer Intern",
    employer: "LA Technologies",
    location: "Khulna, Bangladesh",
    dates: "February 2018 – September 2018",
    contributions: [
      "Contributed to the development of ERP services for company clients.",
    ],
    stack: [],
  },
];

export const education = {
  degree: "Bachelor of Science in Computer Engineering",
  institution:
    "Bangabandhu Sheikh Mujibur Rahman Science and Technology University",
  dates: "2013–2017",
};

export const skills = [
  {
    icon: "shield",
    title: "Identity & Security",
    focus: "Professional delivery",
    items: ["IAM", "CIAM", "PingOne DaVinci", "Keycloak"],
    additional: ["PingFederate", "OAuth 2.0", "OIDC", "SAML", "SSO", "MFA"],
  },
  {
    icon: "server",
    title: "Backend Engineering",
    focus: "Professional delivery",
    items: ["Java", "Spring Boot", "Node.js", "REST APIs", "Microservices"],
    additional: ["NestJS"],
  },
  {
    icon: "layers",
    title: "Frontend Engineering",
    focus: "Professional delivery",
    items: ["React", "JavaScript"],
    additional: [
      "Next.js",
      "TypeScript",
      "Component architecture",
      "Frontend performance",
    ],
  },
  {
    icon: "database",
    title: "Data & Messaging",
    focus: "Professional delivery",
    items: ["RabbitMQ"],
    additional: ["PostgreSQL", "MySQL", "Sequelize"],
  },
  {
    icon: "cloud",
    title: "Cloud & DevOps",
    focus: "Professional delivery",
    items: ["Grafana", "Prometheus"],
    additional: ["AWS", "GCP", "Docker", "Kubernetes", "CI/CD"],
  },
  {
    icon: "sparkles",
    title: "AI & Mobile",
    focus: "Project delivery",
    items: ["Python", "Flutter", "LLM APIs", "Generative AI"],
    additional: [],
  },
] as const;

export const services = [
  {
    icon: "layers",
    title: "Full Stack Development",
    description:
      "Build or extend web applications with React interfaces, backend services and the data model they depend on.",
    deliverables: "Application features, API integration and automated tests.",
  },
  {
    icon: "server",
    title: "Backend & API Development",
    description:
      "Design Java or Node.js services around clear API contracts and maintainable domain boundaries.",
    deliverables: "REST APIs, validation, tests and integration documentation.",
  },
  {
    icon: "shield",
    title: "IAM & Authentication Solutions",
    description:
      "Integrate authentication and account lifecycle workflows with the identity platform your application uses.",
    deliverables:
      "SSO or federation integration plans, account flows and troubleshooting guidance.",
  },
  {
    icon: "plug",
    title: "Enterprise API Integrations",
    description:
      "Connect business systems and make synchronization errors visible and actionable.",
    deliverables: "API connectors, data mapping and monitoring.",
  },
  {
    icon: "network",
    title: "Microservices Architecture",
    description:
      "Evaluate service boundaries and decide where asynchronous processing fits an existing application.",
    deliverables: "Migration plan, service contracts and messaging workflows.",
  },
  {
    icon: "sparkles",
    title: "AI Application Integration",
    description:
      "Integrate LLM APIs into a specific product workflow, such as summarization or content generation.",
    deliverables: "API integration, output validation and workflow evaluation.",
  },
] as const;
