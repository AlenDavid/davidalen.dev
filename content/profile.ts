// Single source of truth for the site copy. Sourced from the LinkedIn export (Dec 2026).

export const profile = {
  name: "David Alen",
  role: "Staff Software Engineer",
  company: "Neon",
  location: "Brazil",
  tagline:
    "I build systems that decide fast and sell more: credit eligibility in under 50 ms (measured) at 300k+ operations a day, and re-engagement with analysis showing a 20% sales lift. Mostly Go, on Kubernetes, with a soft spot for mentoring.",
  url: "https://davidalen.dev",
  links: {
    email: "mailto:me@davidalen.dev",
    github: "https://github.com/AlenDavid",
    linkedin: "https://www.linkedin.com/in/david-alen",
    calendly: "https://calendly.com/davidalen",
  },
  languages: ["Portuguese", "English"],
};

export const highlights = [
  {
    value: "+20%",
    label: "sales lift shown by analysis of re-engaged abandoned leads",
  },
  {
    value: "<50 ms",
    label: "measured credit-decision time, at 300k+ audited ops a day",
  },
  {
    value: "750 → 0",
    label:
      "vulnerabilities across 27 services, closed in one day with 50+ AI agents and no downtime",
  },
  {
    value: "−75%",
    label: "measured latency after moving Lambdas to EKS in Brazil",
  },
];

export const about = [
  "I'm a hands-on engineer who has worked across leadership, architecture, infrastructure, training and product roadmaps. I like designing highly available systems, and I like it even more when the team around them is learning and having a good time.",
  "Right now I'm at Neon's lending unit, where I built a lead-processing engine that decides credit eligibility within 50 ms for 99.99% of requests (measured against its SLO) across 300k+ audited operations a day, and a WhatsApp and push re-engagement flow that brings back leads who abandoned the journey, with analysis showing a 20% sales lift.",
  "I try to build places where people feel free to talk, collaborate and ask the “dumb” questions. I give talks inside the companies I work with and at regional meetups, and I run free online mentoring sessions for anyone who wants them.",
];

export const expertise = [
  "Unwrapping software complexity",
  "Systems design & architecture patterns",
  "Coding best practices & ADRs",
  "SQL & computational efficiency",
  "DevOps & DevSecOps",
  "Team leadership & mentoring",
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["Go", "Python", "C#", "TypeScript", "Java", "PHP", "SQL"],
  },
  {
    group: "Infrastructure",
    items: ["Kubernetes", "AWS", "EKS", "Docker", "Terraform", "Azure"],
  },
  { group: "Frontend", items: ["React", "Vue", "Angular", "Ionic"] },
  {
    group: "Practices",
    items: [
      "Systems design",
      "AI-assisted development",
      "Observability",
      "Testing",
      "CI/CD",
    ],
  },
];

export type Job = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  points: string[];
  tags: string[];
};

export const experience: Job[] = [
  {
    company: "Neon",
    role: "Staff Software Engineer",
    period: "May 2026 — Present",
    location: "Brazil",
    summary:
      "Lending business unit. Building ways for workers to access credit through many channels, whether or not they hold a Neon account.",
    points: [
      "Built a lead-processing engine that decides credit eligibility within 50 ms on a measured 99.99% SLO, handling 300k+ audited operations a day.",
      "Delivered WhatsApp and push re-engagement for leads who abandoned the journey at any step, driven by the last events they generated; analysis showed a 20% sales lift.",
      "Closed 750+ security vulnerabilities across 27 services in a single day by orchestrating 50+ AI agents, with no downtime.",
      "Built a dynamic rate-limiting system so external partners get a smoother, fairer experience.",
      "Supported the migration from AWS Lambdas in the US to EKS in Brazil, cutting measured latency by 75%.",
      "Pushing service availability to 99.9% and response times down.",
      "Created a shared knowledge base for AI-assisted development across teams.",
    ],
    tags: ["Go", "Event-driven", "Kubernetes", "AWS", "AI-assisted dev"],
  },
  {
    company: "e-Core",
    role: "Staff Software Engineer",
    period: "Apr 2025 — May 2026",
    location: "São Paulo, Brazil",
    summary:
      "Led development of a new version of a core insurance product built on microservices.",
    points: [
      "Built and deployed 20+ Go microservices.",
      "Kept a 15-node Kubernetes cluster highly available and fast.",
      "Worked with QA to feed performance insights back into development.",
    ],
    tags: ["Go", "Kubernetes", "Microservices"],
  },
  {
    company: "Invitation Homes",
    role: "Senior Software Engineer",
    period: "Nov 2023 — Jan 2025",
    location: "Dallas, Texas, US",
    summary:
      "Led initiatives that reshaped software processes and improved system performance.",
    points: [
      "Introduced a structured logging pattern for observability and faster troubleshooting.",
      "Ran knowledge-sharing sessions on Go, frontend, backend and architecture patterns.",
      "Kept critical applications running during hurricane disruptions so property statuses stayed accurate.",
    ],
    tags: ["Go", "Observability", "Architecture"],
  },
  {
    company: "Rocket.Chat",
    role: "Senior Backend Engineer (Go)",
    period: "Aug 2022 — Nov 2023",
    location: "Porto Alegre, Brazil",
    summary:
      "Led backend initiatives that improved functionality and reliability.",
    points: [
      "Designed a marketing service integrated with Stripe, ready for future payment providers.",
      "Wrote a Kubernetes Operator to automate resource provisioning during customer cloud migrations.",
      "Built local development tooling to simplify deploying services across projects.",
    ],
    tags: ["Go", "Kubernetes Operators", "Stripe"],
  },
  {
    company: "BairesDev",
    role: "Senior Software Development Engineer",
    period: "May 2021 — Aug 2022",
    location: "Brazil",
    summary:
      "Worked on an experience manager for building websites — React frontend, TypeScript backend, later migrated to Java (Micronaut).",
    points: [
      "Built async ingestion of 10M-row commerce CSVs while keeping response times under 150 ms.",
      "Raised code coverage above 85% on every project I joined.",
      "Led the Google Ads integration to advertise leased homes.",
      "Mentored four developers on unit testing in Vue, React and Node.js.",
    ],
    tags: ["TypeScript", "React", "Node.js", "Java"],
  },
  {
    company: "Meta",
    role: "Java Software Developer",
    period: "Jan 2021 — May 2021",
    location: "São Leopoldo, Brazil",
    summary: "Built client solutions on SAP's in-house software.",
    points: [
      "On-call and incident response for customers like NASA, the NBA and Coca-Cola.",
      "Mentored peers on software engineering good practices.",
    ],
    tags: ["Java", "SAP"],
  },
  {
    company: "Birdie",
    role: "Full Stack Engineer",
    period: "Jul 2020 — Jan 2021",
    location: "Porto Alegre, Brazil",
    summary:
      "Developed the main product with React on the frontend and Lumen (PHP) on the backend.",
    points: [
      "First to introduce and champion unit tests, raising the rate of clean production deploys.",
      "Led the Stripe integration for customer payments.",
      "Ran the Black Friday discount collaboration with the customer platform.",
    ],
    tags: ["React", "PHP", "Stripe"],
  },
  {
    company: "BringUp",
    role: "Software Engineer",
    period: "Aug 2018 — Jul 2020",
    location: "Novo Hamburgo, Brazil",
    summary:
      "Built the main product with Angular, Ionic and PHP, working directly with customers.",
    points: [
      "Deployed backend and frontend on Azure and published mobile apps to both stores.",
      "Gave public talks at startup events that increased lead acquisition.",
      "Mentored an engineering intern.",
    ],
    tags: ["Angular", "Ionic", "PHP", "Azure"],
  },
  {
    company: "Universidade Feevale",
    role: ".NET Developer",
    period: "Jun 2018 — Aug 2018",
    location: "Novo Hamburgo, Brazil",
    summary: "Worked on frontend and backend problems alongside other teams.",
    points: [],
    tags: [".NET", "C#"],
  },
];

export const education = {
  school: "Universidade Feevale",
  degree: "Computer Science",
  period: "2017 — 2024",
};
