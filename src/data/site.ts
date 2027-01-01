// All visible content lives here.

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
    "Senior fullstack developer in Jakarta, growing into product engineering. Software that gives companies faster reports, less manual work and safer control, in logistics, banking and CRM data.",
  headline:
    "Senior fullstack developer in Jakarta, growing into product engineering. Here is what changed for the companies I worked with.",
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
    solution: "First we made the inherited code dependable: bug fixes, unit tests and documentation. Then I joined the product team and built features clients use, such as purchase orders, freight bookings, stock reports and alerts for stuck orders. I work on both the backend and the apps.",
    links: [{ label: "Visit Wayfindr", href: "https://wayfindr.io/" }],
    note: "This is company work, so there are no screens or internals here. Happy to talk about how I work on it.",
  },
  {
    title: "Stremio Remote",
    client: "Own project, open source",
    year: "2026",
    summary: "Control Stremio on a Windows PC from a phone browser: playback, search, episodes and subtitles, plus a d-pad for everything else. One small program on the PC, nothing to install on the phone.",
    tech: ["Go", "WebSocket", "Chrome DevTools Protocol", "Windows"],
    problem: "You are in bed watching a movie on a PC across the room, or on the sofa with a media PC under the living room TV. To pause or pick the next episode, you have to get up. Stremio on Windows had no remote I could open on a phone.",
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
  { value: "90%", text: "faster load on a data quality dashboard at Accenture" },
  { value: "100+", text: "unmaintained applications my team handed over in one year at Astra" },
  { value: "9", text: "people led on TouchBiz Web, six developers and three QA" },
];

export type Impact = {
  benefit: string;
  company: string;
  change: string;
  /** What backs the claim. Say so when it cannot be checked from outside. */
  proof: string;
  link?: { label: string; href: string };
};

export const impact: Impact[] = [
  {
    benefit: "Companies control their own money",
    company: "SMBC Indonesia",
    change: "A company decides who may see, prepare and approve a payment in TouchBiz. Idle funds move to a higher yield account over weekends and holidays. I led the team that built both.",
    proof: "Three years after I left, the store listing still promotes the approval matrix and MaxCash. The Android app has more than 10,000 downloads.",
    link: { label: "TouchBiz on the App Store", href: "https://apps.apple.com/id/app/touchbiz/id1573533268" },
  },
  {
    benefit: "An inherited platform became safe to build on",
    company: "Wayfindr",
    change: "I was one of four people on a new team, plus the CTO, taking over software with few tests and little documentation. We fixed bugs first, then made unit tests and written documentation part of the work.",
    proof: "As a team we went from around 30 backend test files to around 1,800 in about a year. The code is private, so I can explain it in a call but not show it here.",
  },
  {
    benefit: "Clients run more of their logistics in one place",
    company: "Wayfindr",
    change: "On the product team I helped add purchase orders, freight bookings and reports on stock and delivery. An order that stops moving now raises an alert, with a time limit set for each client.",
    proof: "I designed and built the purchase order and freight modules, from the database to the screens.",
  },
  {
    benefit: "Less copying by hand",
    company: "Solar panel rental client",
    change: "Sales and operations used to update device location, status and condition by hand. Now both teams see the same rental data in real time.",
    proof: "A private client system. The CRM sync project below explains how it works.",
  },
  {
    benefit: "Reports people can act on",
    company: "Accenture",
    change: "Executives wait far less for their data quality scorecard. Chatbot conversations became something the business could read in Tableau.",
    proof: "The dashboard loads 90% faster. It is an internal system, so there is no public link.",
  },
  {
    benefit: "Safer releases",
    company: "SMBC Indonesia",
    change: "Automated checks run before a banking release reaches customers, and the weaknesses found in penetration tests were fixed.",
    proof: "Full test coverage across more than 20 repositories, measured in SonarQube.",
  },
  {
    benefit: "Old software gets an owner again",
    company: "Astra International",
    change: "My team took on applications nobody maintained, fixed them and handed them over, so problems had somewhere to go.",
    proof: "More than 100 handovers in one year as a team, listed on my LinkedIn.",
    link: { label: "LinkedIn profile", href: "https://www.linkedin.com/in/alandtiwa" },
  },
];

export const experience = [
  {
    period: "Dec 2025 to now",
    title: "Senior fullstack developer",
    company: "Wayfindr",
    text: "One of four people on a new team, plus the CTO, that took over Bundle, the company's logistics software. Started with bug fixes, unit tests and documentation, then moved to the product team to build new client features.",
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
  {
    period: "Mar 2018 to Mar 2020",
    title: "Developer",
    company: "Astra International, Jakarta",
    text: "Worked in a team that took on applications nobody maintained: found the faults, fixed them and prepared them for handover.",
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
};
