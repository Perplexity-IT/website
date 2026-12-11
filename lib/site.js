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
    short: "Local SEO that puts you on the map. Audits, fixes, and Google Business Profile.",
    column: "customers",
    icon: "search",
  },
  {
    id: "it-services",
    name: "IT Services",
    title: "IT Services",
    short: "On-site managed IT in Salt Lake County. Microsoft 365, Azure, Entra ID, and day-to-day support.",
    column: "support",
    icon: "shield",
  },
  {
    id: "email-migration",
    name: "Email Migration",
    title: "Email Migration",
    short: "Move your email to Microsoft 365 with zero data loss. Mailboxes, calendars, and contacts, done remotely.",
    column: "support",
    icon: "mail",
  },
  {
    id: "managed-dmarc",
    name: "Managed DMARC",
    title: "Managed DMARC",
    short: "Stop spoofed mail from your domain. SPF, DKIM, and DMARC fixed and enforced safely, with monthly monitoring.",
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
    short: "An AI agent that answers your business calls 24/7. It takes booking details, takes messages, and answers questions.",
    column: "ai",
    icon: "phone",
  },
];

// The 9 services in 3 pillars. Used by the homepage, the services page,
// the header mega menu (via `column`), and the brief builder.
export const PILLARS = [
  {
    id: "growth-web",
    title: "Growth & Web",
    outcome: "More customers from search and ads.",
    blurb:
      "A fast website that ranks, and ads that bring in real leads. This is the group for businesses that want the phone to ring more.",
    services: ["web-development", "seo", "google-ads", "meta-ads"],
  },
  {
    id: "modern-it-security",
    title: "Modern IT & Security",
    outcome: "Email and systems that work and stay secure.",
    blurb:
      "The behind the scenes work. Email moved without losing a message, your domain protected from spoofing, and help on site when you need it.",
    services: ["it-services", "email-migration", "managed-dmarc"],
  },
  {
    id: "ai-automation",
    title: "24/7 AI Automation",
    outcome: "Every call and question answered, day or night.",
    blurb:
      "Your website and your phone answer customers when you cannot. You set the answers, so it only says what you tell it to say.",
    services: ["ai-chatbot", "ai-phone-receptionist"],
  },
];

// Honest answers only. No invented prices or timelines beyond the ranges
// stated here. Used both by the on-page FAQ and the FAQPage JSON-LD.
export const FAQS = [
  {
    q: "How long does a website take?",
    a: "Most websites launch in 1–3 weeks from the kickoff call, depending on how much content and how many pages are involved. You get a timeline in the quote before any work starts.",
  },
  {
    q: "How does ad billing work?",
    a: "Your ad spend goes directly to Google or Meta. You pay the platforms, not me, and you own the ad accounts. I charge a flat monthly management fee, never a percentage of your spend, and every campaign runs with a daily budget cap so spend never runs away.",
  },
  {
    q: "What do your IT services cover?",
    a: "Microsoft 365 setup, migrations, and day-to-day administration; Entra ID, Conditional Access, and MFA; Intune device management and Windows Autopilot; Azure VMs, storage, and networking. Plus plain-English support. IT services are on-site in Salt Lake County. Everything else we do is remote and available worldwide.",
  },
  {
    q: "Can you migrate our email to Microsoft 365?",
    a: "Yes, email migration is one of our services. I've moved 5000+ mailboxes to Exchange Online with zero data loss: mail, calendars, and contacts, planned around your schedule so work doesn't stop during the move. Migrations are done fully remotely, so they work for businesses and individuals anywhere.",
  },
  {
    q: "How does the AI phone receptionist work?",
    a: "It answers your business calls with a natural voice, any time of day. Nights, weekends, and when you're busy with another customer. It takes booking details, takes messages, and answers common questions like your hours, location, services, and prices. You set the script and the answers, so it only says what you tell it to say, and anything it can't handle comes to you as a message.",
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
    a: "You talk to the person doing the work. There are no sales reps or account managers in between. That means faster decisions, one person accountable start to finish, and a price that doesn't carry agency overhead.",
  },
  {
    q: "How much does a website cost in Salt Lake City?",
    a: "There is no fixed price list. A five-page brochure site and a web app are different jobs, so every project is quoted flat before work starts, with no hourly billing. Tell me what you need and I'll send a quote you can approve or walk away from.",
  },
  {
    q: "Can you manage my Google Business Profile?",
    a: "Yes. Google Business Profile setup and optimization is part of local SEO: keeping your listing accurate and complete, adding services and photos, and helping it show up when nearby customers search for what you do.",
  },
  {
    q: "What is Managed DMARC, and what does it do for my business?",
    a: "Managed DMARC stops anyone from sending email that looks like it came from your domain. Fake invoices, fake quotes, phishing links to your customers. We map every real tool that sends mail for you, fix your SPF and DKIM records, then move DMARC to full enforcement (p=reject) step by step over a few weeks so your real mail keeps flowing, with a short monthly report on what was blocked. It stops spoofing of your own domain; it does not stop phishing from other domains or a compromised mailbox.",
  },
  {
    q: "Do you work with businesses outside Salt Lake County?",
    a: "Yes. Websites, SEO, ads, AI services, email migrations, and managed DMARC are all delivered remotely, so we work with businesses and individuals anywhere in the world. Only on-site IT support is limited to Salt Lake County, since some of that work is hands-on.",
  },
];

export const PROCESS_STEPS = [
  {
    n: "01",
    title: "Book a call",
    text: "Tell me what you need. A website, better rankings, ads, or IT help. The first conversation is free, with no pressure.",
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
    text: "Monthly management for ads, SEO, and IT keeps things improving, and you can cancel anytime.",
  },
];
