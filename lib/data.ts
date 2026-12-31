import ecomAdminImg from '@/public/assets/images/commerce-cms-cover.png';
import ecomImg from '@/public/assets/images/commerce-storefront-cover.png';
import emsImg from '@/public/assets/images/employee-management-cover.png';
import lingoImg from '@/public/assets/images/lingo-cover.png';
import nodesweepImg from '@/public/assets/images/nodesweep-cover.png';
import stagebookImg from '@/public/assets/images/stagebook-cover.png';

export const profile = {
  name: 'Prathibha Ratnayake',
  shortName: 'Prathibha',
  role: 'Full-stack engineer & team lead',
  // Deliberately not a city. Timezone is the only locality worth stating
  // when the answer to "where" is "wherever the team is".
  timezone: 'GMT+5:30',
  workingStyle: 'Remote, hybrid or onsite',
  relocation: 'Open to relocating',
  // No year here on purpose — it is the one thing on the page guaranteed to
  // go stale, and the sentence is already present tense without it.
  availability: 'Open to new roles, and taking freelance work now.',
  email: 'prathibha_ratnayake@icloud.com',
  phone: '+94 77 294 0633',
  resume: '/Prathibha_Ratnayake_Resume.pdf',
  resumeFilename: 'Prathibha_Ratnayake_Resume.pdf',
  socials: {
    github: 'https://github.com/prathibha97',
    linkedin: 'https://linkedin.com/in/prathibha-ratnayake',
    x: 'https://x.com/prathibha_dev',
  },
} as const;

/** Verified professional contributions, separate from independent projects. */
export const now = {
  company: 'BotCalm',
  headline:
    'Architecture, hands-on delivery and technical leadership.',
  figures: [
    { value: '17', label: 'services in the compliance platform architecture I designed' },
    { value: '10', label: 'engineers directly mentored' },
    { value: '20+', label: 'engineers supported through wider technical guidance' },
  ],
  detail: [
    { label: 'Product delivery', body: 'Full-stack applications with TypeScript, React, Next.js and Node.js, including authentication, permissions and integrations.' },
    { label: 'Architecture', body: 'Designed a 17-service compliance platform architecture, Kafka event flows and Kubernetes deployment topology.' },
    { label: 'Shared foundations', body: 'Created reusable project templates adopted across company teams and projects.' },
    { label: 'Engineering practice', body: 'Established Go testing and code review standards, alongside hands-on mentoring and technical guidance.' },
  ],
} as const;

export const navLinks = [
  { name: 'Experience', hash: '#now' },
  { name: 'Work', hash: '#work' },
  { name: 'About', hash: '#about' },
  { name: 'Path', hash: '#path' },
  { name: 'Writing', hash: '/writing' },
  { name: 'Contact', hash: '#contact' },
] as const;

export const sectionLinks = [
  { name: 'Experience', hash: '#now' },
  { name: 'Work', hash: '#work' },
  { name: 'About', hash: '#about' },
  { name: 'Path', hash: '#path' },
  { name: 'Contact', hash: '#contact' },
] as const;

export type SectionName = (typeof sectionLinks)[number]['name'] | 'Home';

/** Existing projects retained while the independent showcase develops. */
export const upcomingProjects = [
  { slug: 'trimora', title: 'Trimora', status: 'Nearly ready' },
  { slug: 'tiny-link', title: 'Tiny Link', status: 'In development' },
  { slug: 'forge', title: 'Forge', status: 'In development' },
] as const;

export const projectsData = [
  {
    title: 'Stagebook',
    provenance: 'Full-stack application',
    summary: 'A hiring workspace that keeps conversations and next steps connected',
    description:
      'Stagebook brings candidates, position pipelines, interview scheduling and structured feedback into one hiring workspace. The hiring desk surfaces upcoming conversations and missing feedback, while configurable workflows give each position its own interview stages. A forest-green and warm-neutral interface keeps the focus on people and decisions. The app runs on Vercel with PostgreSQL on Neon.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'NextAuth'],
    imageUrl: stagebookImg,
    link: 'https://interview-tracker-gamma.vercel.app/',
    sourceLink: 'https://github.com/prathibha97/interview-tracker',
    year: '2026',
    caseStudy: [
      {
        title: 'The problem',
        body: 'Hiring information often lives in separate candidate lists, calendars and interview notes. Stagebook connects those records so the next action is visible: schedule a conversation, review an interview or collect missing feedback. The dashboard starts with that work, followed by the upcoming agenda and open positions.',
      },
      {
        title: 'A pipeline grounded in interviews',
        body: 'Positions connect to configurable workflows with ordered stages. A candidate’s pipeline placement comes from their latest scheduled or completed interview, keeping the board consistent with the interview record. Candidate profiles bring together notes, tags, status and interview history; interview briefs collect the panel, timing, stage and feedback in one place.',
      },
      {
        title: 'Permissions across the full stack',
        body: 'NextAuth handles sessions, with Prisma connecting the application to PostgreSQL. Admin, manager and interviewer roles control access to the workspace. Report permissions are checked in server actions, and the position and stage endpoints require authentication, so access checks also apply when a request bypasses the interface.',
      },
      {
        title: 'Reports that explain their numbers',
        body: 'Six reports cover candidate status, sources, positions, time to hire, interviewer recommendations and monthly hires. Labeled horizontal bars show counts and shares directly; monthly columns use an integer scale starting at zero, with exact figures available in a table. Loading, empty and failure states are distinct, and server failures surface as errors instead of misleading zero totals.',
      },
      {
        title: 'Designing for daily use',
        body: 'A compact open-book mark, forest-green accents and serif headings give Stagebook a consistent identity. The hiring desk prioritizes follow-ups, the interview page reads as a brief, and reports keep filters and labels close to the data. Responsive navigation, keyboard-accessible controls and readable mobile layouts carry the same workflow onto smaller screens.',
      },
      {
        title: 'Verification and current limits',
        body: 'The application passes 10 automated tests, type checking and a production build. Browser verification covered candidate creation, interview scheduling, completion and structured feedback, as well as report filters and mobile layouts. Production sign-in and reports were verified against the seeded Neon database. Hire timing is an estimate based on the candidate’s last update; a dedicated hire-date event remains future work.',
      },
    ],
  },
  {
    title: 'NodeSweep',
    provenance: 'Independent project',
    summary: 'A local storage explorer for the dependencies your projects leave behind',
    description:
      'NodeSweep discovers Node.js projects, measures their node_modules folders, and makes cleanup a deliberate review process. A graphite-and-olive explorer connects a Next.js interface to a NestJS filesystem API, with SQLite keeping scan history and folder-level cleanup results on the same machine. The repository also includes a landing page and a read-only demo that works without the backend.',
    stack: ['Next.js', 'NestJS', 'TypeScript', 'SQLite', 'Turborepo'],
    imageUrl: nodesweepImg,
    link: 'https://github.com/prathibha97/NOdeSweep/tree/dev',
    linkLabel: 'View source on GitHub',
    year: '2026',
    caseStudy: [
      {
        title: 'The problem',
        body: 'Old prototypes and side projects keep their installed dependencies long after the work has moved on. The useful question is which folders take up space and what can be removed without touching source files. NodeSweep starts with discovery and measurement, then leaves the cleanup decision with the developer.',
      },
      {
        title: 'From backend to usable product',
        body: 'I reorganized the existing NestJS backend into a pnpm and Turborepo monorepo, then built a Next.js App Router frontend with Tailwind, shadcn/ui and SWR. Native folder browsing removes the need to copy filesystem paths. A selected-project pane shows direct package measurements alongside the sortable project list.',
      },
      {
        title: 'Pagination that reaches the database',
        body: 'Project search, sorting and pagination run in SQLite with filtered counts and stable ordering. Activity combines scan and cleanup jobs, applies pagination before loading individual records, and supports type and status filters. Cleanup selections persist across project pages; dashboard totals use SQL aggregates instead of loading every record.',
      },
      {
        title: 'Making cleanup reviewable',
        body: 'Cleanup defaults to a dry run. The interface lists exact folders and measured bytes, then requires a separate acknowledgement before permanent deletion. The backend rejects arbitrary directory targets, symlink targets and symlink ancestors. Source files and lockfiles stay in place. The API binds to loopback, and native-picker requests are restricted to local callers.',
      },
      {
        title: 'Verification',
        body: 'The verified build passes 13 backend tests, three frontend API-boundary tests and five Chrome browser tests. The browser flow covers discovery, scanning, analysis, preview, confirmation, fixture deletion and rescan. Other checks cover paginated API boundaries, cross-page selection, mobile layout and a demo that makes no backend requests. Destructive tests use temporary folders and an in-memory database.',
      },
      {
        title: 'Current scope and tradeoffs',
        body: 'This is a local developer tool with source available on the dev branch. The read-only sample workspace is included in the repository; a public hosted NodeSweep deployment is not linked here. Measurements are logical file bytes and skip symlinks, so shared package stores can differ. Dependency-usage analysis is heuristic. Trash/restore, durable job recovery and immutable cleanup plans remain future work.',
      },
    ],
  },
  {
    title: 'Lingo',
    provenance: 'Course / tutorial project',
    summary: 'A language-learning app built around an authoring tool',
    description:
      'A language course app in the Duolingo mould — lesson trees, a hearts system that gates practice, quests, and a Pro tier on Stripe. The half I care about is the admin side: a full authoring suite, so a course can be built and rearranged without anyone touching the database.',
    stack: ['Next.js', 'PostgreSQL', 'Drizzle', 'Clerk', 'Stripe'],
    imageUrl: lingoImg,
    link: 'https://lingo-lovat.vercel.app/',
    year: '2024',
  },
  {
    title: 'Employee Management',
    provenance: 'Existing project',
    summary: 'One place to run a small company',
    description:
      'Org chart, leave requests, project allocation and payroll in a single surface, for teams that were running all four out of spreadsheets. Every mutation writes an audit record — which turned out to matter more to the people using it than any feature on the original list.',
    stack: ['Next.js', 'MongoDB', 'Mongoose', 'NextAuth'],
    imageUrl: emsImg,
    link: 'https://next-ems.vercel.app/',
    year: '2024',
  },
  {
    title: 'Commerce CMS',
    provenance: 'Existing project',
    summary: 'One dashboard and API for multiple storefronts',
    description:
      'A multi-store dashboard with Clerk authentication, Prisma and PostgreSQL on Neon. Manage products, categories, billboards, sizes and colors; upload images through Cloudinary; and supply the companion storefront through store-scoped public APIs. Stable store slugs create shareable storefront links without a redeployment.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Clerk', 'Stripe'],
    imageUrl: ecomAdminImg,
    link: 'https://ecommerce-admin-pink-gamma.vercel.app/',
    sourceLink: 'https://github.com/prathibha97/ecommerce-admin',
    year: '2023 · updated 2026',
  },
  {
    title: 'Commerce Storefront',
    provenance: 'Existing project',
    summary: 'Dynamic stores with separate persistent carts',
    description:
      'One Next.js deployment serves multiple stores through stable /stores/<slug> URLs. Store discovery comes from the admin API, while each store has its own catalog, category routes and persistent cart. Checkout uses the companion admin’s Stripe integration, validates product ownership and returns customers to the originating store.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Stripe'],
    imageUrl: ecomImg,
    link: 'https://ecommerce-store-three-plum.vercel.app/',
    sourceLink: 'https://github.com/prathibha97/ecommerce-store',
    year: '2023 · updated 2026',
  },
] as const;

export const experiencesData = [
  {
    title: 'Software Engineer – Team Lead',
    org: 'BotCalm (Pvt) Ltd · Remote',
    description: 'Designed a Go-based financial compliance platform architecture, including service boundaries, Kafka event flows and Kubernetes deployment topology. Led technical planning and cross-functional delivery, directly mentored 10 engineers and provided wider guidance to 20+ engineers. Created React, Next.js and NestJS templates adopted across all company teams and projects. Developed tenant-aware authentication, permissions, TypeScript SDK functionality and NestJS backend features, and contributed Terraform configurations for AWS infrastructure.',
    date: 'Jan 2025 — Nov 2026',
  },
  {
    title: 'Software Engineer (Full Stack)',
    org: 'BotCalm (Pvt) Ltd · Remote',
    description: 'Developed token-request interfaces, developer dashboards and shared web components with Next.js and TypeScript. Built wallet and swap functionality, implemented Redis-backed caching, configured standalone builds and Docker packaging, and maintained Jenkins pipelines and deployment workflows.',
    date: 'Jul 2024 — Jan 2025',
  },
  {
    title: 'Software Engineer',
    org: 'Sphiria Digital Studio (Pvt) Ltd · Remote',
    description: 'Led three engineers building a customer portal for ticket management, task assignment and client communication with Next.js and Node.js. Extended internal workflow modules, led code reviews and built deployment pipelines using AWS EC2, S3 and Route 53.',
    date: 'Apr 2024 — Jul 2024',
  },
  {
    title: 'Junior Software Engineer',
    org: 'Sphiria Digital Studio (Pvt) Ltd · Remote',
    description: 'Developed a two-sided marketplace connecting event managers with audio and video service providers, including listings, real-time chat and proposal submission. Built internal management modules and full-stack applications with MongoDB, Express.js, React, Node.js and Next.js.',
    date: 'Apr 2023 — Apr 2024',
  },
  {
    title: 'Trainee Developer – Intern',
    org: 'Sphiria Digital Studio (Pvt) Ltd · Remote',
    description: 'Assisted with implementing the employee management system and supported the engineering team on other ongoing software projects.',
    date: 'Jan 2023 — Apr 2023',
  },
  {
    title: 'Operations Analyst',
    org: 'HealthRecon Connect (Pvt) Ltd · Remote',
    description: 'Conducted accounts receivable reporting, root-cause analysis and management reporting for healthcare revenue cycle operations. Supported operational compliance and prioritised account resolution through reporting and analysis.',
    date: 'Jan 2021 — Aug 2022',
  },
  {
    title: 'BSc (Hons) Computer Science',
    org: 'University of Staffordshire, United Kingdom',
    description: 'Honours degree in Computer Science.',
    date: '2023 — 2024',
  },
  {
    title: 'Advanced Diploma in Computer Science',
    org: 'Scottish Qualifications Authority (SQA)',
    description: 'Advanced Diploma in Computer Science.',
    date: '2020 — 2022',
  },
  {
    title: 'Higher National Diploma in Business Management',
    org: 'NIBM, Sri Lanka',
    description: 'A foundation in business and management before moving into software engineering.',
    date: '2017 — 2019',
  },
] as const;

/** No version numbers — they rot. Everything here is in the CV for a reason. */
export const stackData = [
  { label: 'Core stack', items: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Node.js'] },
  { label: 'Backend', items: ['NestJS', 'Express.js', 'Go', 'REST APIs', 'GraphQL', 'Microservices'] },
  { label: 'Data & messaging', items: ['PostgreSQL', 'MongoDB', 'Redis', 'Apache Kafka', 'Prisma', 'GORM'] },
  { label: 'Infrastructure', items: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'Git', 'CI/CD'] },
  { label: 'Quality & observability', items: ['Testify', 'Testcontainers', 'ESLint', 'Prettier', 'Husky', 'Prometheus', 'Grafana', 'Sentry'] },
] as const;
