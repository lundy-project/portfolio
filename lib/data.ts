export const profile = {
  name: "Seab Lundy",
  initials: "SL",
  title: "Java Spring Boot Developer — Microservices",
  location: "Phnom Penh, Cambodia",
  email: "seablundy@gmail.com",
  website: "https://www.lundy.work",
  telegram: "https://t.me/seablundy",
  github: "https://github.com/lundyseab",
  linkedin: "https://www.linkedin.com/in/lundy-seab",
  summary:
    "Java Spring Boot Developer with more than 2 years of application development, teaching, and mentoring. Proficient in backend programming and DevOps, with hands-on experience building an online examination platform and leading projects such as StackNotes (microservices), TestPilot, and APILens. I take technical ideas to real-world systems, from design and development to deployment, while strengthening teamwork and problem-solving along the way.",
};

export type SkillCategory = {
  name: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    name: "Backend & Microservices",
    skills: [
      "Java",
      "Spring Boot",
      "Spring MVC",
      "Spring Security",
      "JWT",
      "Microservices",
      "API Gateway",
      "Kafka",
      "Keycloak (SSO)",
      "Web Development",
    ],
  },
  {
    name: "Data & Storage",
    skills: ["PostgreSQL", "Redis", "MinIO"],
  },
  {
    name: "CI/CD & GitOps",
    skills: ["Secure CI/CD", "Jenkins", "Argo CD", "Git", "GitHub"],
  },
  {
    name: "Cloud & Container Platforms",
    skills: ["Kubernetes", "Docker", "AWS (ECS, EKS)", "DigitalOcean"],
  },
  {
    name: "Security & DevSecOps",
    skills: ["Gitleaks", "SonarQube", "Trivy", "OWASP ZAP", "PKI", "SSL/TLS"],
  },
  {
    name: "Networking & Service Mesh",
    skills: ["Networking", "Istio Service Mesh", "MikroTik", "UniFi", "VPN", "DNS"],
  },
  {
    name: "Monitoring & Logging",
    skills: ["Prometheus", "Grafana", "ELK Stack"],
  },
  {
    name: "Infrastructure & Automation",
    skills: ["Linux", "Bash Script", "Ansible", "HashiCorp Vault"],
  },
];

export type Role = {
  title: string;
  period: string;
  bullets: string[];
};

export type Experience = {
  company: string;
  location: string;
  position: string;
  type: string;
  period: string;
  roles: Role[];
};

export const experiences: Experience[] = [
  {
    company: "AMK Bank Plc (via Jobify)",
    location: "Phnom Penh",
    position: "Java Spring Boot Developer (Microservice)",
    type: "Outsourced · Full Time",
    period: "Nov 2026 — Present",
    roles: [
      {
        title: "Java Spring Boot Developer · Microservices",
        period: "10 Nov 2026 — Present",
        bullets: [
          "Develop and maintain Spring Boot microservices for AMK Bank Plc's core and digital banking platforms.",
          "Design RESTful APIs and integrate services with PostgreSQL, Redis, and Keycloak-based authentication.",
          "Collaborate with DevOps and QA teams on containerised delivery through CI/CD pipelines.",
        ],
      },
    ],
  },
  {
    company: "Korea Software HRD Center",
    location: "Phnom Penh",
    position: "IT Instructor, DevOps Engineer & Network Administrator",
    type: "Full Time",
    period: "Jan 2024 — Jul 2026",
    roles: [
      {
        title: "DevOps Engineer & Network Administrator",
        period: "Apr 2024 — Jul 2026",
        bullets: [
          "Taught the DevOps engineer course in collaboration with a local banking partner.",
          "Managed the center's networking and servers, and deployed internal and external services.",
          "Periodically led and mentored development projects (mid-April to mid-July) and advanced student projects (October to December).",
        ],
      },
      {
        title: "Cybersecurity Instructor",
        period: "Mar 2025 — Jul 2026",
        bullets: [
          "Researched and taught a fundamental cybersecurity course.",
          "Led and mentored PentraBox, an AI-assisted vulnerability assessment project integrating self-hosted LLMs with SonarQube, in collaboration with South Korean company Hunesion.",
        ],
      },
      {
        title: "Java Instructor",
        period: "Jan 2024 — Mar 2024",
        bullets: [
          "Taught Java from beginner level through OOP concepts, data structures, and the MVC pattern.",
        ],
      },
    ],
  },
  {
    company: "The University of Cambodia",
    location: "Phnom Penh",
    position: "IT Support",
    type: "Internship · Part-Time",
    period: "Nov 2023 — Mar 2024",
    roles: [
      {
        title: "IT Support Internship",
        period: "Nov 2023 — Mar 2024",
        bullets: [
          "Responsible for setup computer operating system, network, and application installation.",
        ],
      },
    ],
  },
];

export type ProjectTag = "backend" | "devops" | "fullstack";

export type Project = {
  name: string;
  org: string;
  year: string;
  role: string;
  featured: boolean;
  tags: ProjectTag[];
  stack: string[];
  bullets: string[];
};

export const projects: Project[] = [
  {
    name: "StackNotes (Spring Microservices)",
    org: "Korea Software HRD Center",
    year: "2024",
    role: "Led Project",
    featured: true,
    tags: ["backend", "devops"],
    stack: [
      "Spring Boot",
      "Microservices",
      "API Gateway",
      "Kafka",
      "Next.js",
      "PostgreSQL",
      "Jenkins",
      "Kubernetes",
      "Argo CD",
    ],
    bullets: [
      "Led and mentored the design and implementation of StackNotes, a collaborative platform with search, notifications, posting unresolved questions, and accepting answers as solutions, all within customizable workspaces.",
      "Built on a microservice architecture with Spring Boot, an API Gateway, Kafka, Next.js, and PostgreSQL.",
      "Delivered CI/CD for every service with Jenkins, Kubernetes, and Argo CD.",
    ],
  },
  {
    name: "Online Examination Platform (Spring Boot)",
    org: "Korea Software HRD Center",
    year: "2025",
    role: "Backend & Deployment",
    featured: true,
    tags: ["backend", "devops"],
    stack: [
      "Spring Boot",
      "Spring Security",
      "Keycloak",
      "PostgreSQL",
      "Redis",
      "MinIO",
      "Docker",
    ],
    bullets: [
      "Designed and implemented KSHRD's online examination platform API, handling real-time examination updates for 70 students simultaneously.",
      "Implemented Keycloak-based Single Sign-On (SSO), Spring Security, Redis session management, PostgreSQL, and MinIO (S3-compatible) object storage for secure file management.",
      "Containerized the application using Docker.",
    ],
  },
  {
    name: "TestPilot (Full-Stack Project)",
    org: "Korea Software HRD Center",
    year: "2025",
    role: "Led Project",
    featured: false,
    tags: ["fullstack"],
    stack: ["Spring Boot", "Next.js", "Redis", "PostgreSQL"],
    bullets: [
      "Led and mentored the team in designing and implementing TestPilot, an API testing automation platform.",
      "Enables developers to create, manage, and reuse custom test cases for API endpoints, streamlining automated testing and improving development efficiency.",
    ],
  },
  {
    name: "APILens (Full-Stack Project)",
    org: "Korea Software HRD Center",
    year: "2026",
    role: "Led Project",
    featured: false,
    tags: ["fullstack"],
    stack: ["Spring Boot", "Spring AI", "Next.js", "PostgreSQL", "Swagger / OpenAPI"],
    bullets: [
      "Led mentoring on the design and implementation of APILens, a centralized platform that helps development teams manage API changes across versions.",
      "Provides API version tracking, breaking-change detection, and team collaboration.",
      "Built with Spring Boot, Next.js, PostgreSQL, and Spring AI integrated with Swagger/OpenAPI to simplify API change management.",
    ],
  },
];

export const education = [
  {
    degree: "Bachelor Degree of Information Technology (IT)",
    school: "The University of Cambodia",
    period: "2020 — 2023",
    detail: "GPA: 3.51 / 4.0",
  },
  {
    degree: "High School Diploma",
    school: "Preah Bat Norodom High School",
    period: "2018 — 2019",
    detail: "",
  },
];

export type Training = {
  name: string;
  org: string;
  period: string;
  detail: string;
  award: string;
};

export const training: Training[] = [
  {
    name: "Full-Stack with Blockchain Technology",
    org: "Korea Software HRD Center",
    period: "Jul 2023 — Dec 2023",
    detail:
      "Studied blockchain with Hyperledger and the NoSQL database CouchDB. Backend developer and blockchain infrastructure owner for Certify, a platform that issues certificates from templates and stores them securely on a blockchain ledger.",
    award: "Top 1 Award",
  },
  {
    name: "Intensive Full-Stack Web Development",
    org: "Korea Software HRD Center",
    period: "Feb 2023 — Jul 2023",
    detail:
      "Backend developer for Portify, a platform for creating portfolios and seeking jobs, using Spring MVC, JWT, and a PostgreSQL database I designed.",
    award: "Top 1 Award",
  },
];

export const languages = [
  { name: "Khmer", level: "Native" },
  { name: "English", level: "Very Good" },
];
