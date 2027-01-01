// All visible content lives here.
// Assumptions to confirm:
// - Wayfindr: the start month (taken from the first commit, December 2025).

export type Project = {
  title: string;
  client: string;
  year: string;
  tech: string[];
  problem: string;
  solution: string;
  /** Shown when the row is open, with the images, links and note. */
  summary: string;
  images?: { src: string; alt: string; width: number; height: number }[];
  links?: { label: string; href: string }[];
  note?: string;
};

export const site = {
  name: "Aland Samuel Tiwa",
  url: "https://porto.bukantiwa.my.id",
  title: "Aland Samuel Tiwa, senior fullstack developer in Jakarta",
  description:
    "Senior fullstack developer in Jakarta, growing into product engineering. Backend services and the apps on top of them, for logistics, business banking and CRM data.",
  headline:
    "Senior fullstack developer in Jakarta, growing into product engineering. Here is what was broken, and what I did about it.",
  email: "aland.samuel.tiwa@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/alandsamuel" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/alandtiwa" },
  ],
};

export const projects: Project[] = [
  {
    title: "Bundle",
    client: "Wayfindr",
    year: "2026",
    summary: "The software a logistics company runs on, from the order in a shop to the parcel leaving a warehouse.",
    tech: ["TypeScript", "NestJS", "Vue 3", "PostgreSQL", "Docker"],
    problem: "Wayfindr handles freight, customs, warehousing and delivery for brands in many markets. Each shop and each warehouse brings its own system, and none of them were built for each other.",
    solution: "I work on both halves of Bundle: the backend services that talk to shops and warehouses, and the client and admin apps people use all day. A change usually starts in the database and ends on a screen.",
    links: [{ label: "Visit Wayfindr", href: "https://wayfindr.io/" }],
    note: "This is company work, so there are no screens or internals here. Happy to talk about how I work on it.",
  },
  {
    title: "Stremio Remote",
    client: "Own project, open source",
    year: "2026",
    summary: "Control Stremio on a Windows PC from a phone browser: playback, search, episodes and subtitles, plus a d-pad for everything else. One small program on the PC, nothing to install on the phone.",
    tech: ["Go", "WebSocket", "Chrome DevTools Protocol", "Windows"],
    problem: "With a PC plugged into the TV, the mouse is on the desk and you are on the sofa. Stremio on Windows had no remote I could open on a phone.",
    solution: "No phone app. The PC serves a web page, and a QR code or PIN pairs the phone. Codes work once and expire after five minutes, and any phone can be revoked from the PC.",
    images: [
      { src: "/work/stremio-playing.webp", alt: "Phone page with the title, seek bar, playback buttons and volume", width: 780, height: 1400 },
      { src: "/work/stremio-navigate.webp", alt: "Phone page with a d-pad, OK, Back and Home buttons", width: 780, height: 1400 },
      { src: "/work/stremio-search.webp", alt: "Phone page with search results for movies and series", width: 780, height: 1400 },
    ],
    links: [
      { label: "Code on GitHub", href: "https://github.com/alandsamuel/stremio-remote-access" },
      { label: "Download", href: "https://github.com/alandsamuel/stremio-remote-access/releases/latest" },
    ],
  },
  {
    title: "Expense bot",
    client: "Own project, open source",
    year: "2026",
    summary: "Text “makan nasi padang 20000”, choose a category, and the expense is saved in Notion. Monthly summaries, search and a wishlist are chat commands too.",
    tech: ["Node.js", "WhatsApp Web", "Notion API", "Veryfi OCR", "Jest"],
    problem: "Tracking expenses fails at the moment you have to open another app. WhatsApp is already open.",
    solution: "Let people write the way they talk, and keep the data in Notion where they can edit it. Only numbers on an allow list can use the bot.",
    links: [{ label: "Code on GitHub", href: "https://github.com/alandsamuel/wa-bot" }],
  },
  {
    title: "Chat board",
    client: "Own project, private",
    year: "2026",
    summary: "A plugin for Paseo, an agent harness for running coding agents. Progress, estimated cost, pull requests and Jira tickets sit beside each chat.",
    tech: ["TypeScript", "React Native", "GitHub CLI", "Atlassian CLI"],
    problem: "With several coding agents running, the hard part is knowing where each one is. The answer was spread over chats, GitHub and Jira.",
    solution: "Put it next to the conversation, and make it clickable. Clicking a task that is not done sends its text to the chat.",
    note: "The repository is private for now.",
  },
  {
    title: "CRM sync",
    client: "Client project",
    year: "2024",
    summary: "Two CRMs that stay equal, so sales and operations see the same solar panel rentals in real time. Asset tracking became more accurate. It runs on Azure Function Apps with monitoring.",
    tech: ["TypeScript", "Azure Functions", "Azure SQL", "Monday GraphQL API", "Application Insights"],
    problem: "Sales and operations needed the same rental data. Device location, usage status and condition were updated by hand.",
    solution: "Sync in both directions. Webhooks carry changes as they happen, and scheduled functions track changes on both sides.",
  },
  {
    title: "TouchBiz",
    client: "SMBC Indonesia",
    year: "2021 to 2023",
    summary: "Business banking on phone and web. I was technical lead for TouchBiz Web: React microfrontends on Single-SPA, sharing one design language with the mobile app.",
    tech: ["React.js", "React Native", "Node.js", "GraphQL", "PostgreSQL", "Docker"],
    problem: "A company account has many hands on it. The app had to carry a company's own rules about who may see, prepare and approve.",
    solution: "I led user management, account information, notifications and Maxcash, which moves idle funds to a higher yield account over weekends and holidays. I also worked on loans and time deposits, and fixed penetration test findings on mobile and web.",
    images: [
      { src: "/work/touchbiz.webp", alt: "TouchBiz web sign-in page in Indonesian, with fields for company ID, email and password", width: 768, height: 385 },
    ],
    links: [
      { label: "Web app", href: "https://touchbiz.smbci.com/" },
      { label: "Android app", href: "https://play.google.com/store/apps/details?id=com.btpn.touchbiz" },
      { label: "iOS app", href: "https://apps.apple.com/id/app/touchbiz/id1573533268" },
    ],
  },
];

export const highlights = [
  { value: "90%", text: "faster load on Accenture's data quality dashboard" },
  { value: "9", text: "people led on TouchBiz Web, six developers and three QA" },
  { value: "20+", text: "repositories with full test coverage at SMBC Indonesia" },
];

export const experience = [
  {
    period: "Dec 2025 to now",
    title: "Senior fullstack developer",
    company: "Wayfindr",
    text: "NestJS services and Vue 3 apps for Bundle, the company's logistics software.",
  },
  {
    period: "Dec 2024 to Dec 2025",
    title: "Senior fullstack developer",
    company: "Independent, remote",
    text: "Connected a client's internal systems to Monday with TypeScript, Azure Functions and Azure Data Factory.",
  },
  {
    period: "Dec 2023 to Nov 2024",
    title: "Business architecture senior analyst",
    company: "Accenture, Jakarta",
    text: "Made the data quality dashboard load 90% faster. Built the pipeline that brought chatbot messages into Tableau, and ran production support.",
  },
  {
    period: "Apr 2022 to Dec 2023",
    title: "Technical lead",
    company: "SMBC Indonesia, formerly Bank BTPN",
    text: "Led six developers and three QA engineers on TouchBiz Web. Owned architecture decisions, code review and releases, and mentored juniors.",
  },
  {
    period: "Mar 2021 to Apr 2022",
    title: "Fullstack engineer",
    company: "SMBC Indonesia, formerly Bank BTPN",
    text: "Built TouchBiz features test first. Automated iOS and Android pipelines in Jenkins, with full test coverage across more than 20 repositories.",
  },
  {
    period: "Mar 2020 to Mar 2021",
    title: "IT trainee, CHIP#5",
    company: "SMBC Indonesia, formerly Bank BTPN",
    text: "Three months of full-stack training with TDD and pair programming, then nine months on live projects.",
  },
];

export const stack = [
  { label: "Frontend", items: "React, React Native, Vue, TypeScript, Redux" },
  { label: "Backend", items: "Node.js, NestJS, Express, Go, Java, Flask, .NET" },
  { label: "Data", items: "PostgreSQL, MySQL, MongoDB, Firebase" },
  { label: "Cloud", items: "Azure, GCP, OpenShift, Docker, Jenkins, GitHub Actions, CircleCI" },
  { label: "Watching it run", items: "Dynatrace, ELK, Crashlytics, Tableau, SonarQube" },
];

export const alsoBuilt = {
  title: "Jaztip",
  text: "social commerce through the chat app you already use. I built the web and mobile interfaces.",
  href: "https://apps.apple.com/id/app/jaztip-jasa-titip/id1445353917",
  linkLabel: "Jaztip on the App Store",
};
