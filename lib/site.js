export const EMAIL = "nabin@perplexityit.com";
export const MAILTO =
  "mailto:nabin@perplexityit.com?subject=Book%20a%20call%20—%20Perplexity%20IT";

// Canonical site URL. Still the Vercel preview URL because perplexityit.com
// points at the old GoDaddy Website Builder site. When DNS moves to Vercel,
// change this to https://perplexityit.com and update sitemap.xml,
// robots.txt, and llms.txt to match.
export const SITE_URL = "https://website-git-main-perplexity-it.vercel.app";

export const LINKEDIN = "https://www.linkedin.com/in/nabinpkl";
export const FACEBOOK_PAGE =
  "https://www.facebook.com/people/Perplexity-It/61596653379520/";

export const SERVICES = [
  {
    id: "web-development",
    name: "Websites",
    title: "Web Development",
    short: "Fast, modern websites built to turn visitors into customers.",
    column: "customers",
    icon: "code",
  },
  {
    id: "google-ads",
    name: "Google Ads",
    title: "Google Ads",
    short: "Search and Performance Max campaigns that bring in real leads.",
    column: "customers",
    icon: "target",
  },
  {
    id: "meta-ads",
    name: "Meta Ads",
    title: "Meta Ads",
    short: "Facebook and Instagram campaigns, managed month to month.",
    column: "customers",
    icon: "megaphone",
  },
  {
    id: "seo",
    name: "SEO",
    title: "SEO",
    short: "Local SEO that puts you on the map — audits, fixes, and Google Business Profile.",
    column: "customers",
    icon: "search",
  },
  {
    id: "it-services",
    name: "IT Services",
    title: "IT Services",
    short: "On-site managed IT in Salt Lake County — Microsoft 365, Azure, Entra ID, and day-to-day support.",
    column: "support",
    icon: "shield",
  },
  {
    id: "email-migration",
    name: "Email Migration",
    title: "Email Migration",
    short: "Move your email to Microsoft 365 with zero data loss — mailboxes, calendars, and contacts, done remotely.",
    column: "support",
    icon: "mail",
  },
  {
    id: "managed-dmarc",
    name: "Managed DMARC",
    title: "Managed DMARC",
    short: "Stop spoofed mail from your domain — SPF, DKIM, and DMARC fixed and enforced safely, with monthly monitoring.",
    column: "support",
    icon: "mail-shield",
  },
  {
    id: "ai-chatbot",
    name: "AI Chatbot",
    title: "AI Chatbot",
    short: "A chatbot for your website that answers customer questions 24/7, trained on your own business info.",
    column: "ai",
    icon: "chat",
  },
  {
    id: "ai-phone-receptionist",
    name: "AI Phone Receptionist",
    title: "AI Phone Receptionist",
    short: "An AI agent that answers your business calls 24/7 — takes booking details, takes messages, answers questions.",
    column: "ai",
    icon: "phone",
  },
];

// Real projects only. `visual` keys map to gradients + icons in ProjectCard.
// `href` is set only where a real public site exists.
export const PROJECTS = [
  {
    tag: "Web app",
    title: "LotteryMigo",
    category: "web",
    text: "Lottery statistics and number tools. A 1,400+ draw archive that updates three times a week, a physics-based number drum, heatmaps and charts, a ticket checker, and printable number sheets.",
    href: "https://lotterymigo.com",
    visual: "lottery",
    domain: "lotterymigo.com",
  },
  {
    tag: "Streaming",
    title: "iptvdekh.com",
    category: "web",
    text: "11,000+ live channels in one fast single-page app — USA, India, Nepal, movies, news, sports, and kids categories, with search, favorites, and a featured-live rail.",
    href: "https://iptvdekh.com",
    visual: "tv",
    domain: "iptvdekh.com",
  },
  {
    tag: "Trading app",
    title: "BitBullGold",
    category: "app",
    text: "Solana trading desktop for Windows — a local-first scanner with private keys encrypted in memory, direct RPC execution, Jupiter Aggregator V6 routing, Jito tip bundles, and Raydium/Pump/Meteora feeds, with fail-safes for balance, position, and slippage.",
    href: "https://bitbullgold.com",
    visual: "bull",
    domain: "bitbullgold.com",
  },
  {
    tag: "Content",
    title: "Techfolio",
    category: "web",
    text: "Daily tech and finance content on Instagram and Facebook — three posts and a motion-graphics reel every day, built on an automated overnight production pipeline.",
    href: null,
    visual: "chart",
    domain: "Perplexity IT",
  },
  {
    tag: "Reference app",
    title: "Knowledge Book",
    category: "app",
    text: "A 1,200-entry sysadmin and DevOps reference app — searchable manuals, cheatsheets, and tools across 15 chapters, built from a curated open knowledge base.",
    href: null,
    visual: "book",
    domain: "Perplexity IT",
  },
  {
    tag: "App",
    title: "Flight Radar",
    category: "app",
    text: "A live flight-tracking app: radar and map views of aircraft over Salt Lake City, flight search with follow mode, and tap-a-plane route details.",
    href: null,
    visual: "radar",
    domain: "Perplexity IT",
  },
  {
    tag: "Client website",
    title: "The Clean Rainbow",
    category: "web",
    text: "Website for a Utah house-cleaning company serving Utah County and Salt Lake County, including Provo and Orem — with an instant price estimator, service pages for standard, deep, move-in/out, and recurring cleans, and a booking request form.",
    href: "https://thecleanrainbow.com",
    visual: "clean",
    domain: "thecleanrainbow.com",
  },
  {
    tag: "Client website",
    title: "YeneG",
    category: "web",
    text: "Website for a neighborhood general store — six departments of everyday merchandise (groceries, home & kitchen, clothing, beauty, cleaning, electronics), with a searchable department browser and a build-and-copy shopping list.",
    href: "https://www.yenegeneral.com",
    visual: "store",
    domain: "yenegeneral.com",
  },
  {
    tag: "Games",
    title: "Gem Peaks",
    category: "game",
    text: "An original Himalayan match-3 game — 12 levels from Lukla to the summit, with dynamic difficulty, streaks, and a weekly race.",
    href: null,
    visual: "gem",
    domain: "Perplexity IT",
  },
  {
    tag: "Games",
    title: "Mountain Rush",
    category: "game",
    text: "A downhill avalanche survival runner built in Godot — seven switchable modes from snowball roll to wingsuit glide, across 20 real mountains.",
    href: null,
    visual: "mountain",
    domain: "Perplexity IT",
  },
  {
    tag: "Animation",
    title: "Above the Cloud",
    category: "animation",
    text: "An original animated Everest adventure in vertical 9:16: a Nepali engineer falls through the Khumbu Icefall into a hidden valley where yeti built a civilization. Pilot episode 'Icefall' is made; the 6-episode first season is in production.",
    href: null,
    visual: "cloud",
    domain: "Perplexity IT",
  },
];

// Portfolio categories for the Our Work page accordion. Techfolio sits
// under Web development — it's web-published content, and Animation gets
// its own group for the series.
export const WORK_CATEGORIES = [
  {
    id: "web",
    label: "Web development",
    blurb: "Websites and web platforms people use every day.",
    noun: "project",
  },
  {
    id: "app",
    label: "App development",
    blurb: "Desktop and mobile apps, designed and shipped.",
    noun: "project",
  },
  {
    id: "game",
    label: "Game development",
    blurb: "Original games, built in-house from idea to release.",
    noun: "project",
  },
  {
    id: "ai",
    label: "AI services",
    blurb: "Chatbots, phone receptionists, and agents for your business.",
    noun: "service",
  },
  {
    id: "animation",
    label: "Animation",
    blurb: "An original animated series, made in-house.",
    noun: "project",
  },
];

// AI services shown on the Our Work page as offerings, not portfolio case
// studies — no invented clients or stats. The chatbot on this site is the
// live demo of the first one.
export const AI_OFFERINGS = [
  {
    title: "AI chatbot",
    text: "Answers your website visitors 24/7 — trained on your own business info, captures leads, and hands off to you whenever a question is beyond it.",
    icon: "chat",
    href: "/services#ai-chatbot",
  },
  {
    title: "AI phone receptionist",
    text: "Answers your business calls with a natural voice, any time of day — takes booking details, takes messages, and answers common questions like hours, location, and prices.",
    icon: "phone",
    href: "/services#ai-phone-receptionist",
  },
  {
    title: "AI agents",
    text: "Customer-support, lead-qualification, and email follow-up agents that work through your inbox and pipeline while you focus on the work itself.",
    icon: "target",
    href: "/services",
  },
];

// Honest answers only — no invented prices or timelines beyond the ranges
// stated here. Used both by the on-page FAQ and the FAQPage JSON-LD.
export const FAQS = [
  {
    q: "How long does a website take?",
    a: "Most websites launch in 1–3 weeks from the kickoff call, depending on how much content and how many pages are involved. You get a timeline in the quote before any work starts.",
  },
  {
    q: "How much does a website cost?",
    a: "Every project is quoted flat before work starts — no hourly billing and no surprises. Tell me what you need (pages, features, timeline) and I'll send a quote you can approve or walk away from.",
  },
  {
    q: "How does ad billing work?",
    a: "Your ad spend goes directly to Google or Meta — you pay the platforms, not me, and you own the ad accounts. I charge a flat monthly management fee, never a percentage of your spend, and every campaign runs with a daily budget cap so spend never runs away.",
  },
  {
    q: "What do your IT services cover?",
    a: "Microsoft 365 setup, migrations, and day-to-day administration; Entra ID, Conditional Access, and MFA; Intune device management and Windows Autopilot; Azure VMs, storage, and networking — plus plain-English support. IT services are on-site in Salt Lake County — everything else we do is remote and available worldwide.",
  },
  {
    q: "Can you migrate our email to Microsoft 365?",
    a: "Yes — email migration is one of our services. I've moved 500+ mailboxes to Exchange Online with zero data loss: mail, calendars, and contacts, planned around your schedule so work doesn't stop during the move. Migrations are done fully remotely, so they work for businesses and individuals anywhere.",
  },
  {
    q: "How does the AI phone receptionist work?",
    a: "It answers your business calls with a natural voice, any time of day — nights, weekends, and when you're busy with another customer. It takes booking details, takes messages, and answers common questions like your hours, location, services, and prices. You set the script and the answers, so it only says what you tell it to say, and anything it can't handle comes to you as a message.",
  },
  {
    q: "What does the AI chatbot need from me?",
    a: "Your services, prices, hours, and the questions customers ask most. I train the chatbot on your own business info, put it on your website, and it answers visitors 24/7, captures leads, and hands off to you whenever a question is beyond it.",
  },
  {
    q: "Do I own my website and accounts?",
    a: "Yes. Your website, domain, ad accounts, and data are yours. There is no lock-in, and monthly management can be cancelled anytime.",
  },
  {
    q: "Why hire a one-person company instead of an agency?",
    a: "You talk to the person doing the work — no sales reps, no account managers, no hand-offs. That means faster decisions, one person accountable start to finish, and a price that doesn't carry agency overhead.",
  },
  {
    q: "How much does a website cost in Salt Lake City?",
    a: "There is no fixed price list — a five-page brochure site and a web app are different jobs, so every project is quoted flat after a call. Tell me what you need and I'll send a quote you can approve or walk away from.",
  },
  {
    q: "Can you manage my Google Business Profile?",
    a: "Yes — Google Business Profile setup and optimization is part of local SEO: keeping your listing accurate and complete, adding services and photos, and helping it show up when nearby customers search for what you do.",
  },
  {
    q: "What is Managed DMARC, and what does it do for my business?",
    a: "Managed DMARC stops anyone from sending email that looks like it came from your domain — fake invoices, fake quotes, phishing links to your customers. We map every real tool that sends mail for you, fix your SPF and DKIM records, then move DMARC to full enforcement (p=reject) step by step over a few weeks so your real mail keeps flowing, with a short monthly report on what was blocked. It stops spoofing of your own domain; it does not stop phishing from other domains or a compromised mailbox.",
  },
  {
    q: "Do you work with businesses outside Salt Lake County?",
    a: "Yes — websites, SEO, ads, AI services, email migrations, and managed DMARC are all delivered remotely, so we work with businesses and individuals anywhere in the world. Only on-site IT support is limited to Salt Lake County, since some of that work is hands-on.",
  },
];

export const PROCESS_STEPS = [
  {
    n: "01",
    title: "Book a call",
    text: "Tell me what you need — a website, better rankings, ads, or IT help. The first conversation is free, with no pressure.",
  },
  {
    n: "02",
    title: "Plan & quote",
    text: "I scope the work and send a flat quote with a timeline. Nothing starts until you approve it.",
  },
  {
    n: "03",
    title: "Build & launch",
    text: "I build, you review, we launch together. Most websites are live in 1–3 weeks.",
  },
  {
    n: "04",
    title: "Grow & support",
    text: "Monthly management for ads, SEO, and IT keeps things improving — and you can cancel anytime.",
  },
];
