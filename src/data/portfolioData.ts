export type RoomId =
  | 'intro'
  | 'projects'
  | 'skills'
  | 'experiments'
  | 'experience'
  | 'contact'
  | 'corkboard';

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  highlights: string[];
  liveUrl?: string;
  repoUrl?: string;
  status: 'Live' | 'Open Source' | 'In Progress';
}

export interface SkillGroup {
  category: string;
  items: { name: string; note: string }[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
}

export interface EducationItem {
  title: string;
  subtitle: string;
}

export interface ExperimentItem {
  title: string;
  kind: string;
  description: string;
  tech: string[];
  link?: string;
}

export const PORTFOLIO_DATA = {
  owner: {
    name: 'Abhishek Yadav',
    title: 'Backend & DevOps Engineer',
    tagline: 'Building resilient APIs, cloud infrastructure, and end-to-end web products.',
    location: 'Panipat, Haryana, India (Remote-friendly)',
    availability: 'Open to Backend, DevOps & Full-Stack Engineering roles',
    neonSign: 'Ship Resilient Systems',
    email: 'abhishekyadav6502@gmail.com',
    phone: '+91 9817681830',
    resumeFileName: 'Abhishek_Resume.pdf',
    socials: {
      github: 'https://github.com/DesirArman007',
      linkedin: 'https://www.linkedin.com/in/desirarman/',
      x: 'https://x.com',
      resume: `${import.meta.env.BASE_URL}resume.pdf`,
    },
  },

  corkboardNotes: [
    {
      title: 'Status: Available',
      body: 'Open to Backend, DevOps, and Full-Stack SDE roles & select freelance builds.',
      color: 'bg-amber-100',
    },
    {
      title: 'Core Stack',
      body: 'Node.js, Go, TypeScript, PostgreSQL, Redis, Docker, Kubernetes & Azure.',
      color: 'bg-emerald-100',
    },
    {
      title: 'Currently Exploring',
      body: 'Infrastructure-as-Code with Terraform, Kubernetes internals, and distributed Go services.',
      color: 'bg-sky-100',
    },
    {
      title: 'How to Navigate',
      body: 'Use WASD or Arrow keys to walk around the studio, and press E (or click any room) to inspect.',
      color: 'bg-rose-100',
    },
  ],

  about: {
    roomTitle: 'Coffee & Intro',
    headline: "Hey, I'm Abhishek — I architect backends, automate infra, and ship full-stack products.",
    dialogueLeft: 'So, backend or DevOps?',
    dialogueRight: 'Both. From APIs to Terraform.',
    bio: [
      "I enjoy building things end to end, from designing backend APIs and databases to deploying and managing applications in the cloud.",
      "I work mainly with Node.js, Go, and modern web technologies, while exploring Docker, Kubernetes, and infrastructure automation. I also enjoy contributing to open source, learning how things work under the hood, and solving problems along the way.",
    ],
    facts: [
      { label: 'Focus', value: 'Backend Architecture, Cloud & DevOps' },
      { label: 'Core Stack', value: 'Node.js / Go + Postgres + Docker / K8s' },
      { label: 'Fuel', value: 'Coffee & Late-Night Deploys' },
      { label: 'Superpower', value: 'Learning fast, building things, and figuring out the hard parts' },
    ],
  },

  projects: [
    {
      id: 'gotechy',
      title: 'GoTechy Web Platform',
      tagline: 'Creator brand hub & tech review portal for 2.08L+ followers and 85M+ views',
      description:
        'Designed and built the official web platform for GoTechy (gotechy.in) as a freelance build, showcasing tech reviews, gear recommendations, store links, and multi-platform creator metrics.',
      tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Responsive UI'],
      highlights: [
        'Built and shipped the live production site (gotechy.in) featuring dedicated Home, Store, Team, and About sections.',
        'Integrated live social reach highlights across YouTube (97.5K+ subscribers) and Instagram (111K+ followers) totaling 85M+ views.',
      ],
      liveUrl: 'https://gotechy.in',
      status: 'Live',
    },
    {
      id: 'ecommerce-infra',
      title: 'E-Commerce Backend: CI/CD, Terraform & K8s',
      tagline: 'Cloud-native Go & PostgreSQL service with automated Azure & Kubernetes delivery',
      description:
        'A production-ready Go + PostgreSQL backend packaged into an ~11 MB multi-stage Docker image, provisioned on Microsoft Azure with Terraform, and deployed via GitHub Actions and Kubernetes.',
      tech: ['Go', 'PostgreSQL', 'Docker', 'Terraform', 'Kubernetes', 'Azure', 'GitHub Actions'],
      highlights: [
        'Containerized a Go + PostgreSQL backend with a multi-stage Dockerfile (~11 MB runtime image) and Docker Compose.',
        'Provisioned Azure VNet, NSG, static IP, and Ubuntu VM via Terraform + cloud-init for one-command teardown/creation.',
        'Built a GitHub Actions CI/CD pipeline running tests, pushing to Docker Hub, and deploying over SSH on push to main.',
        'Deployed on Kubernetes (minikube) with Deployments, Services, Secrets, PVCs, and health probes; debugged CrashLoopBackOff and connection issues via kubectl.',
      ],
      repoUrl: 'https://github.com/DesirArman007',
      status: 'Open Source',
    },
    {
      id: 'workraze',
      title: 'WorkRaze',
      tagline: 'Full-stack job aggregation and application tracking platform',
      description:
        'A high-speed job discovery platform gathering fresh openings directly from company career pages, combining a TypeScript/Node.js MERN stack with Python scraping and resume-parsing pipelines.',
      tech: ['TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Python', 'Redis', 'Google OAuth 2.0'],
      highlights: [
        'Developed RESTful APIs for job discovery, application tracking, user management, and company-wise browsing.',
        'Built automated Python job-scraping pipelines (Selenium) and NLP resume-parsing workflows to match candidates with roles.',
        'Designed MongoDB schemas with text, compound, and TTL indexes alongside Redis caching, JWT auth, and Google OAuth 2.0.',
      ],
      liveUrl: 'https://www.workraze.com',
      repoUrl: 'https://github.com/DesirArman007/workraze',
      status: 'Live',
    },
    {
      id: 'taqa-platform',
      title: 'TAQA Marketplace Backend',
      tagline: 'Multi-role B2B/B2C marketplace engine with automated Stripe & recovery flows',
      description:
        'An end-to-end marketplace backend built for a US-based client supporting Buyers, Sellers, and Admins with automated payment reconciliation and onboarding recovery.',
      tech: ['Node.js', 'Express.js', 'PostgreSQL', 'Redis', 'Stripe', 'JWT'],
      highlights: [
        'Implemented RBAC, JWT auth, and automatic token refresh across Buyer, Seller, and Admin roles.',
        'Designed a 20+ table relational schema paired with a Redis caching layer for high-frequency listing reads.',
        'Integrated Stripe webhooks and an automated email recovery flow to re-engage sellers with incomplete checkouts.',
      ],
      status: 'Live',
    },
    {
      id: 'redis-rate-limiter',
      title: 'Redis Rate Limiter',
      tagline: 'Atomic Redis-backed Express.js rate-limiting middleware with Lua scripts',
      description:
        'A lightweight, configurable Express.js middleware backed by Redis supporting Fixed Window, Sliding Window, and Token Bucket algorithms with custom client key generation.',
      tech: ['JavaScript', 'Node.js', 'Express.js', 'Redis', 'Lua'],
      highlights: [
        'Implemented three rate-limiting algorithms: Fixed Window, Sliding Window, and Token Bucket.',
        'Used atomic Redis Lua scripts for Sliding Window and Token Bucket to prevent race conditions under concurrent traffic.',
        'Supports custom client key generators and clean 429 Too Many Requests responses with an application-supplied Redis client.',
      ],
      repoUrl: 'https://github.com/DesirArman007/redis-rate-limiter',
      status: 'Open Source',
    },

  ] as ProjectItem[],
  skills: [
    {
      category: 'Languages',
      items: [
        { name: 'JavaScript & TypeScript', note: 'ES6+, strict typing, async architectures' },
        { name: 'Go (Golang)', note: 'Concurrent backend services, lightweight multi-stage binaries' },
        { name: 'Java & SQL', note: 'Object-oriented systems, relational query design' },
      ],
    },
    {
      category: 'Backend, Auth & Databases',
      items: [
        { name: 'Node.js / Express.js / Next.js', note: 'REST APIs, RBAC, rate limiting, full-stack delivery' },
        { name: 'PostgreSQL, MongoDB & Supabase', note: '20+ table schemas, text/compound/TTL indexes, migrations' },
        { name: 'Redis', note: 'High-throughput read caching, rate-limiting, session stores' },
        { name: 'JWT, OAuth 2.0 & Stripe', note: 'Token refresh flows, Google OAuth, automated payment webhooks' },
      ],
    },
    {
      category: 'DevOps & Cloud',
      items: [
        { name: 'Docker & Docker Compose', note: 'Multi-stage builds (~11 MB), multi-container local & prod stacks' },
        { name: 'Kubernetes & kubectl', note: 'Deployments, Services, Secrets, PVCs, probes, debugging' },
        { name: 'Terraform & Microsoft Azure', note: 'IaC provisioning (VNet, NSG, static IP, Ubuntu VMs, cloud-init)' },
        { name: 'GitHub Actions & Linux', note: 'Automated test/build/SSH deploy pipelines' },
      ],
    },
    {
      category: 'Developer & AI Tooling',
      items: [
        { name: 'Git & GitHub', note: 'Branching workflows, PR reviews, open-source contributions' },
        { name: 'Railway & Render', note: 'Managed cloud hosting and zero-downtime deployments' },
        { name: 'Claude, Codex & Copilot', note: 'AI-assisted engineering, test generation, and code review' },
      ],
    },
  ] as SkillGroup[],

  experiments: [

    {
      title: 'fix(core): surface parent document when branch ID is passed as document ID',
      kind: 'Merged PR · oxynote/oxynote #505',
      description:
        'Updated unknownDocumentError to query FetchDocumentByBranchID and return actionable guidance naming the parent document_id and branch_id while wrapping ErrUnknownDocument.',
      tech: ['Go', 'MCP', 'Backend'],
      link: 'https://github.com/oxynote/oxynote/pull/505',
    },
    {
      title: 'fix(web): prevent stale dark class when system theme is light',
      kind: 'Merged PR · oxynote/oxynote #392',
      description:
        'Fixed SSR auto color-mode hydration so switching to or loading in auto mode respects a light system theme instead of getting stuck on a stale dark cookie.',
      tech: ['TypeScript', 'Vue', 'Nuxt', 'SSR'],
      link: 'https://github.com/oxynote/oxynote/pull/392',
    },
    {
      title: 'fix(web): search all stored fields in VictoriaLogs',
      kind: 'Open PR · oxynote/oxynote #577',
      description:
        'Extended VictoriaLogs block search across all stored fields using pack_json and JSON-value matching (preserving < v1.50.0 compatibility) with field-value UI highlighting.',
      tech: ['TypeScript', 'VictoriaLogs', 'LogsQL', 'Vitest'],
      link: 'https://github.com/oxynote/oxynote/pull/577',
    },
    {
      title: 'fix(auth-realtime): log Hocuspocus hook errors as structured records',
      kind: 'Open PR · oxynote/oxynote #440',
      description:
        'Added a structured Pino error overload and wrapped Hocuspocus hooks to emit single JSON ERROR records with documentName and preserved stack traces while suppressing duplicate stderr output.',
      tech: ['TypeScript', 'Node.js', 'Pino', 'Hocuspocus'],
      link: 'https://github.com/oxynote/oxynote/pull/440',
    }, {
      title: 'snigateway: include HTTP listener hostnames in SNI extraction',
      kind: 'Merged PR · gke-labs/gateway-api-reference-implementation #1622',
      description:
        'Updated tunnel.ExtractHostnames so HTTP listeners with hostnames are registered with the frontend for Host-header routing alongside HTTPS and TLS listeners, plus unit and SNIGateway e2e tests.',
      tech: ['Go', 'Kubernetes', 'Gateway API', 'E2E Testing'],
      link: 'https://github.com/gke-labs/gateway-api-reference-implementation/pull/1622',
    }
  ] as ExperimentItem[],

  experience: [
    {
      role: 'Backend Developer Intern',
      company: 'Tensorik',
      period: 'March 2026 — September 2026',
      location: 'Remote',
      summary:
        'Architected internal hiring automation systems and independently delivered client web applications end-to-end.',
      bullets: [
        'Built an end-to-end Hiring Management System (Node.js/Express, Next.js) handling tracking, screening, interviews, and offers for 500+ candidates with one-click email automation.',
        'Independently shipped two client products owning frontend and backend: greenlinecartravels.com and an e-commerce platform for Khaja Mobiles.',
        'Implemented API rate limiting and abuse prevention to maintain service stability under load.',
      ],
    },
    {
      role: 'Freelance Backend Developer',
      company: 'Independent Contractor',
      period: 'April 2026 — June 2026',
      location: 'Remote (US Client)',
      summary:
        'Sourced, architected, and delivered the TAQA multi-role e-commerce and marketplace backend.',
      bullets: [
        'Engineered multi-role authentication (Buyers, Sellers, Admins) with JWT, automatic token refresh, and RBAC.',
        'Integrated Stripe payments end-to-end, automating success, failure, and cancellation reconciliation.',
        'Designed a 20+ table database with Redis caching and built an automated email recovery flow for incomplete seller checkouts.',
      ],
    },

  ] as ExperienceItem[],

  education: [
    {
      title: 'MCA',
      subtitle: '2024-26',
    },
  ] as EducationItem[],
};