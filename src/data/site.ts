// All portfolio content lives here. Edit this file to change text, projects or images.
// Every fact below comes from the projects on this laptop; nothing is invented.

export const person = {
  name: "Muhammad Muhamid",
  role: "Full-stack engineer",
  location: "Karachi, Pakistan",
  email: "muslimmuhamid01@gmail.com",
  github: "https://github.com/MuhammadMuhamid",
  linkedin: "https://www.linkedin.com/in/muhammadmuhamid/",
  intro:
    "I design and build production web apps end to end: React and Next.js frontends, Node.js APIs, PostgreSQL data and the deployments behind them. Since 2021 most of my work has been in crypto, first EVM dApps and now mostly Solana.",
};

export const rotating = ["trading platforms", "Solana products", "crypto dashboards", "SaaS & HR systems", "payment flows", "marketing sites"];

export const stats = [
  { value: 5, suffix: "+", label: "years shipping React apps" },
  { value: 25, suffix: "+", label: "projects and client sites" },
  { value: 925, suffix: "", label: "GitHub contributions this year" },
  { value: 800, suffix: "+", label: "commits on $LOG alone" },
];

export type Shot = { src: string; alt: string; long?: string };
export type Project = {
  slug: string;
  title: string;
  short: string;
  kicker: string;
  year: string;
  role: string;
  accent: string;
  cover: Shot;
  gallery: Shot[];
  summary: string;
  problem: string;
  built: string[];
  stack: string[];
  facts: { k: string; v: string }[];
  links: { label: string; href: string }[];
  diagram?: "bot" | "hrm" | "crm" | "split" | "chart";
  note?: string;
};

export const projects: Project[] = [
  {
    slug: "the-log",
    title: "$LOG: a behavioural memory of Solana wallets",
    short: "$LOG",
    kicker: "Solana · on-chain forensics · live product",
    year: "2026",
    role: "Founder engineer: product, full stack, data",
    accent: "#e9dfc6",
    cover: { src: "/work/log-home.webp", alt: "$LOG home page: the chain writes, the log remembers" },
    gallery: [
      { src: "/work/log-feed.webp", alt: "$LOG feed with a forensic screening of a token launch" },
      { src: "/work/log-verdict.webp", alt: "$LOG Verdict page" },
      { src: "/work/log-wallet.webp", alt: "$LOG wallet profile page" },
      { src: "/work/log-chapter.webp", alt: "A published $LOG chapter" },
    ],
    summary:
      "Wallet-forensics infrastructure for Solana. It reads every pump.fun launch it watches, fingerprints the wallets involved, and remembers them, so the next launch is easier to read.",
    problem:
      "Traders on new Solana tokens can't tell who they are trading against. Bundlers, snipers and coordinated wallets rotate addresses, and most tools only show the current snapshot. $LOG keeps a public register of what wallets did, and ties every claim to a transaction anyone can open.",
    built: [
      "A public feed that flags bundlers, snipers, deployers, insiders and coordinated clusters for every launch",
      "Pre-Buy Check and Verdict: paste a contract address, get a forensic reading with each number linked to its transaction",
      "Wallet profiles that follow funders across fresh addresses, so rotating wallets doesn't clear the record",
      "LLM-narrated chapters (Claude API) written from on-chain numbers, plus a Telegram bot and a whitepaper",
      "A tagged, frozen revision for hackathon judging, with Docker deploys behind Caddy",
    ],
    stack: ["Next.js 15", "TypeScript", "PostgreSQL", "Prisma", "Solana web3.js", "Claude API", "Zod", "Docker", "Caddy"],
    facts: [
      { k: "Commits", v: "800+" },
      { k: "Built for", v: "Colosseum hackathon" },
      { k: "Wallets fingerprinted", v: "85,871" },
    ],
    links: [
      { label: "Live site", href: "https://thelog.fun" },
      { label: "Telegram bot", href: "https://t.me/TheLOGFeedBot" },
    ],
  },
  {
    slug: "trading-platform",
    title: "Trading Scene: charting, backtesting and live signals",
    short: "Trading platform",
    kicker: "Trading · fintech · 2026",
    year: "2026",
    role: "Sole engineer: architecture, frontend, backend, research",
    accent: "#2962ff",
    cover: { src: "/work/tv-chart.webp", alt: "Trading Scene chart workspace with drawing tools, watchlist and strategy tester" },
    gallery: [
      { src: "/work/tv-backtests.webp", alt: "Quick backtest screen" },
      { src: "/work/tv-optimizers.webp", alt: "Optimizer results with in-sample and out-of-sample split" },
      { src: "/work/tv-manual.webp", alt: "Built-in operator manual" },
    ],
    summary:
      "A TradingView-style platform for Binance spot markets: chart, screen, backtest, optimise, alert, and hand trades to a separate execution bot.",
    problem:
      "Strategy research, live alerts and order execution usually live in different tools, so backtests and live trading drift apart. I built one platform where the live runner and the research tools share the same backtest engine, and where nothing that decides trades can touch exchange keys.",
    built: [
      "Chart workspace: candles, 25 drawing tools, indicators, layouts, watchlists and a Pine-style editor",
      "Spot screener, alerts, trade journal and an operations console",
      "A canonical backtest engine shared by the live runner and the Python research optimisers",
      "Live strategy runner that sends signed webhooks to the execution bot",
      "Binance market-data pipeline into PostgreSQL, deployed on AWS",
    ],
    stack: ["Next.js", "React", "TypeScript", "Fastify", "PostgreSQL", "lightweight-charts", "AWS", "Pine Script"],
    facts: [
      { k: "Commits", v: "700+" },
      { k: "Drawing tools", v: "25" },
      { k: "Repositories", v: "3, split by design" },
    ],
    links: [{ label: "Code on GitHub", href: "https://github.com/MuhammadMuhamid/my-tradingview-clone" }],
    diagram: "chart",
    note: "Screens captured from my local copy without market data loaded.",
  },
  {
    slug: "execution-bot",
    title: "Binance execution bot with signed order authority",
    short: "Execution bot",
    kicker: "Trading · security · 2026",
    year: "2026",
    role: "Sole engineer",
    accent: "#ff5a1f",
    cover: { src: "", alt: "" },
    gallery: [],
    summary:
      "The half of the trading system that places orders. It is the only service with exchange keys, and it acts only on signed, single-use authority from the platform.",
    problem:
      "If the service that decides trades can also spend money, one bug or one leaked webhook can drain an account. I split the system so a compromised alert can only reduce exposure, never add it.",
    built: [
      "Receives canonical buy and sell decisions and turns them into Binance Spot market orders",
      "Every exposure-increasing BUY needs paired platform order intent plus signed, single-use authority",
      "Direct TradingView alerts can only send exits, so positions can still be closed if the platform is down",
      "Dry-run mode, multi-pair bots and a 3Commas-style monitoring dashboard",
      "CI secret scanning on every commit",
    ],
    stack: ["Node.js", "TypeScript", "Prisma", "Docker", "Binance API", "Webhooks"],
    facts: [
      { k: "Commits", v: "73" },
      { k: "Holds keys", v: "Only this service" },
      { k: "Default mode", v: "Dry run" },
    ],
    links: [{ label: "Code on GitHub", href: "https://github.com/MuhammadMuhamid/3commabotclone" }],
    diagram: "bot",
  },
  {
    slug: "crypto-dashboards",
    title: "LAVA AI, HYPX AI and Sentinel AI dashboards",
    short: "Crypto dashboards",
    kicker: "Web3 · AI · 2025 to now",
    year: "2025",
    role: "Frontend developer at LAVA AI",
    accent: "#7c3aed",
    cover: { src: "/work/sentinel.webp", alt: "Sentinel AI homepage: verify hype early, trade smarter", long: "/work/sentinel-long.webp" },
    gallery: [
      { src: "/work/lava.webp", alt: "LAVA AI dashboard wallet gate" },
      { src: "/work/sentinel-long.webp", alt: "Sentinel AI full homepage" },
    ],
    summary:
      "Token-intelligence dashboards for crypto traders, shipped under three brands from one codebase, with EVM and Solana wallets, live data, an AI analyst and exportable reports.",
    problem:
      "The client wanted several branded products without maintaining several apps. I built one React codebase that ships as LAVA AI, HYPX AI and Sentinel AI, each with its own look.",
    built: [
      "Wallet connect for EVM chains (Reown AppKit, wagmi, ethers) and Solana (wallet-adapter)",
      "Live market and social data from CoinMarketCap and the X API, charted with lightweight-charts and Chart.js",
      "An AI chatbot on the Grok API with business rules and validated answers",
      "PDF reports generated from live data (jsPDF, react-pdf, html2canvas)",
      "An Earn feature: Solana staking with SPL-Token and Anchor",
    ],
    stack: ["React", "Vite", "TypeScript", "Tailwind", "TanStack Query", "Solana web3.js", "Anchor", "wagmi", "ethers"],
    facts: [
      { k: "Brands", v: "3 from 1 codebase" },
      { k: "Chains", v: "EVM + Solana" },
      { k: "Iterations", v: "20+ versions" },
    ],
    links: [],
  },
  {
    slug: "nexthive-hrm",
    title: "NextHive HRM: HR, attendance and hiring",
    short: "HR system",
    kicker: "Business software · 2026",
    year: "2026",
    role: "Full-stack engineer for NextHive Agency",
    accent: "#f5b700",
    cover: { src: "", alt: "" },
    gallery: [],
    summary:
      "A complete HR platform for an agency: employees, attendance, leave, recruitment, notifications and reports, built in eight phases to version 1.0.",
    problem:
      "Department heads needed to manage their own people without seeing anyone else's, and the company needed a record of every change that nobody could quietly edit.",
    built: [
      "Employee records, org structure, attendance with office networks, leave and approvals",
      "Department-head portal and admin panel; recruitment pipeline with a public careers site",
      "Roles and permissions scoped to self, team, department or company",
      "Append-only audit tables enforced by a database trigger, and a security centre",
      "Monorepo with API, admin app, careers app, shared Zod schemas and Playwright end-to-end tests",
    ],
    stack: ["NestJS", "Next.js 15", "PostgreSQL 16", "Prisma", "Zod", "Turborepo", "pnpm", "Playwright"],
    facts: [
      { k: "Phases", v: "8, all complete" },
      { k: "Apps", v: "API, admin, careers" },
      { k: "Status", v: "v1.0, pilot-ready" },
    ],
    links: [],
    diagram: "hrm",
    note: "Private client system. Diagram shown instead of screens.",
  },
  {
    slug: "prestige-crm",
    title: "Prestige CRM: invoices and Stripe payment links",
    short: "Payments CRM",
    kicker: "Payments · 2026",
    year: "2026",
    role: "Full-stack engineer for Prestige Publishing House",
    accent: "#0b2a6b",
    cover: { src: "", alt: "" },
    gallery: [],
    summary:
      "A sales CRM for a publishing house: build an invoice, send a private payment link, and let Stripe mark it paid.",
    problem:
      "Sales agents were sending invoices by hand and checking payments manually. The CRM turns each invoice into a secure checkout link and updates its status from Stripe automatically.",
    built: [
      "Invoice builder with products, discounts, tax, sale type, lead source and a live total",
      "Private payment page: invoice on one side, Stripe's card form on the other",
      "Stripe webhooks mark invoices paid; PDF invoices on demand",
      "Search, status filters and totals for paid, unpaid, expired and void",
    ],
    stack: ["Next.js", "Stripe", "React PDF", "SQLite", "JWT (jose)", "Nodemailer"],
    facts: [
      { k: "Payments", v: "Stripe Elements + webhooks" },
      { k: "Invoices", v: "PDF + payment link" },
      { k: "Auth", v: "JWT sessions" },
    ],
    links: [],
    diagram: "crm",
    note: "Real customer data stays private, so the flow is drawn.",
  },
  {
    slug: "strategy-optimisers",
    title: "Strategy optimisers that don't fool themselves",
    short: "Optimisers",
    kicker: "Quant research · 2026",
    year: "2026",
    role: "Sole engineer",
    accent: "#00a86b",
    cover: { src: "/work/tv-optimizers.webp", alt: "Optimizer results with in-sample and out-of-sample columns" },
    gallery: [],
    summary:
      "Five genetic-algorithm optimisers for crypto strategies across 15-minute, 5-minute and 1-hour data, with every winner tested on data it never saw.",
    problem:
      "Optimisers happily overfit. A parameter set that looks great in a backtest often fails live. These optimisers separate in-sample tuning from out-of-sample testing and show both side by side.",
    built: [
      "Five independent GA optimisers (MTF confluence and MA/risk-reward families)",
      "In-sample / out-of-sample validation, with failures shown in red",
      "Uses the platform's canonical backtest engine, so research matches live behaviour",
      "A live alert runner for strategies that pass",
    ],
    stack: ["Python", "Genetic algorithms", "Backtesting", "Binance OHLC", "Pine Script"],
    facts: [
      { k: "Optimisers", v: "5" },
      { k: "Timeframes", v: "15m · 5m · 1h" },
      { k: "Validation", v: "IS / OOS" },
    ],
    links: [],
    diagram: "split",
  },
];

export type Site = { name: string; type: string; year: string; stack: string; img: string; long: string; at?: string };
export const sites: Site[] = [
  { name: "Craftline Digital Solutions", type: "Agency website", year: "2026", stack: "Next.js 16 · Tailwind v4 · MDX", img: "/work/craftline.webp", long: "/work/craftline-long.webp" },
  { name: "Prestige Publishing House", type: "Publishing website, SEO rebuild", year: "2026", stack: "Next.js · static export", img: "/work/prestige.webp", long: "/work/prestige-long.webp" },
  { name: "Sentinel AI", type: "Crypto AI product site", year: "2025", stack: "React · Vite · Tailwind", img: "/work/sentinel.webp", long: "/work/sentinel-long.webp", at: "LAVA AI" },
  { name: "Solus Labs", type: "Web3 incubator website", year: "2023", stack: "React · Framer Motion", img: "/work/soluslabs.webp", long: "/work/soluslabs-long.webp", at: "TrustVibes" },
  { name: "TrustVibes", type: "Creator ecosystem website", year: "2023", stack: "React · Vite · Swiper", img: "/work/trustvibes.webp", long: "/work/trustvibes-long.webp", at: "TrustVibes" },
  { name: "Wagerpro", type: "On-chain gaming landing page", year: "2026", stack: "Vite · AOS · Swiper", img: "/work/wagerpro.webp", long: "/work/wagerpro-long.webp" },
  { name: "Bling", type: "Crypto charity token site", year: "2023", stack: "Vite · Bootstrap 5", img: "/work/bling.webp", long: "/work/bling-long.webp" },
  { name: "Damoon", type: "Meme token site", year: "2026", stack: "HTML · Vite rewrite", img: "/work/damoon.webp", long: "/work/damoon-long.webp" },
  { name: "AlphaWebStudioz", type: "Web agency website", year: "2026", stack: "HTML · React", img: "/work/alphaweb.webp", long: "/work/alphaweb-long.webp" },
];

export const graphics = [
  { src: "/work/social-01.webp", alt: "Prestige social post", tall: false },
  { src: "/work/social-05.webp", alt: "Prestige story design", tall: true },
  { src: "/work/social-04.webp", alt: "Prestige social post", tall: false },
  { src: "/work/social-10.webp", alt: "Prestige social post", tall: false },
  { src: "/work/social-13.webp", alt: "Prestige story design", tall: true },
  { src: "/work/social-11.webp", alt: "Prestige social post", tall: false },
  { src: "/work/social-15.webp", alt: "Prestige social post", tall: false },
  { src: "/work/social-29.webp", alt: "Prestige social post", tall: false },
];

export const services = [
  { t: "Web3 & Solana", d: "Wallet connect for EVM and Solana, SPL tokens, Anchor programs, on-chain analytics and dApp frontends.", k: "web3" },
  { t: "Trading systems", d: "Charting, backtesting, optimisers, alerting and exchange execution with keys kept safe.", k: "trade" },
  { t: "Full-stack SaaS", d: "Next.js and NestJS apps with PostgreSQL, roles and permissions, audit logs and tests.", k: "saas" },
  { t: "AI features", d: "LLM chat and narration with guardrails, on Claude and Grok, wired to real data.", k: "ai" },
  { t: "Payments & reports", d: "Stripe checkout links and webhooks, invoices, and PDF reports from live data.", k: "pay" },
  { t: "Marketing sites", d: "Fast, SEO-ready sites and landing pages with motion that doesn't slow them down.", k: "web" },
];

export const jobs = [
  { from: "2025", to: "Now", title: "Frontend developer, Web3", org: "LAVA AI", where: "Remote",
    pts: ["Built the LAVA AI dashboards, later shipped as HYPX AI and Sentinel AI", "EVM and Solana wallets, X API and CoinMarketCap data, Grok chatbot with guardrails", "PDF reports from live data and a Solana staking feature"] },
  { from: "2024", to: "Now", title: "Freelance full-stack engineer", org: "Self-employed", where: "Remote",
    pts: ["Prestige Publishing House: website, CRM with Stripe payment links, social media system", "NextHive Agency: HR, attendance and hiring platform; publishing website", "Own products: $LOG on Solana, and a trading platform with an execution bot"] },
  { from: "2024", to: "2025", title: "Frontend React developer", org: "Orbitek Technologies", where: "Karachi",
    pts: ["React apps with secure payment flows", "PDF reports from several APIs, such as vehicle history reports"] },
  { from: "2024", to: "2024", title: "Software developer", org: "Methvin", where: "Remote, New Zealand",
    pts: ["Construction estimating tools and dashboards in React and DevExtreme with live calculations"] },
  { from: "2023", to: "2024", title: "Junior frontend developer", org: "TrustVibes", where: "Karachi",
    pts: ["Responsive React sites for clients, many of them crypto and NFT launches"] },
  { from: "2018", to: "2022", title: "BS Computer Science", org: "SZABIST", where: "Karachi",
    pts: ["Final-year project: FixIt, a React Native home-services app with a Node.js and MongoDB backend"] },
];

export const process = [
  { t: "Understand", d: "A short call and a written brief: what the product must do, who uses it, what can't go wrong." },
  { t: "Plan", d: "Architecture, data model and milestones in writing before any code, so cost and scope are clear." },
  { t: "Build", d: "Weekly working builds you can click, with tests on the parts that move money or data." },
  { t: "Ship & hand over", d: "Deployment, a runbook and a handover document, so your team can run it without me." },
];

export const stack = [
  "React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "NestJS", "Fastify", "Express", "Python", "FastAPI",
  "PostgreSQL", "Prisma", "MongoDB", "Solana", "Anchor", "Rust", "wagmi", "viem", "ethers", "Stripe",
  "Docker", "AWS", "Vercel", "Turborepo", "Playwright", "Claude API", "Pine Script", "React Native",
];

export const alsoBuilt = [
  "Solana on-chain game: Anchor program in Rust plus an off-chain worker",
  "DYORTOOLS: EVM token research dApp (wagmi, viem, RainbowKit)",
  "Token presale dApp (web3-react, WalletConnect)",
  "Watson Publishing Press: Next.js and MDX site",
  "Metasia Celebs, GreenTech and Personifi sites at TrustVibes",
  "Vehicle history report platform with payments (Orbitek)",
  "MERN e-commerce store, admin dashboard and Stripe backend",
  "FixIt: React Native app, final-year project",
];
