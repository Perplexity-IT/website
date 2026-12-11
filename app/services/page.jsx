import { MAILTO, PILLARS } from "../../lib/site";
import BreadcrumbJsonLd from "../../components/BreadcrumbJsonLd";

export const metadata = {
  title: "Services | Web Development, SEO, Meta Ads, Google Ads, IT Services, Email Migration, Managed DMARC, AI Chatbot and AI Phone Receptionist",
  description:
    "Perplexity IT services for businesses and individuals worldwide: fast websites, SEO, Meta and Google ad campaigns, email migration to Microsoft 365, managed DMARC email authentication, an AI chatbot for your website, and an AI phone receptionist that answers every call. On-site IT services in Salt Lake County, Utah.",
  alternates: { canonical: "/services" },
};

const SERVICES_DETAIL = {
  "web-development": {
    id: "web-development",
    title: "Web Development",
    question: "What kind of websites does Perplexity IT build?",
    intro:
      "Fast, modern websites built with current tools (Next.js, Vercel). They load quickly, rank well, and turn visitors into customers.",
    points: [
      "Business websites, personal sites, landing pages, and web apps",
      "Mobile-first design. Most of your customers are on phones",
      "Built for speed: fast load times help rankings and conversions",
      "Easy to update, and you own everything",
    ],
  },
  seo: {
    id: "seo",
    title: "SEO",
    question: "What does Perplexity IT's SEO service do?",
    intro:
      "Local SEO that puts your business on the map, literally. Audits, technical fixes, and Google Business Profile work that helps nearby customers find you first.",
    points: [
      "Site audits: speed, mobile, titles, headings, broken links",
      "Local keyword research for the terms your customers search",
      "Google Business Profile setup and optimization",
      "Service and location pages, content, and schema markup",
    ],
  },
  "meta-ads": {
    id: "meta-ads",
    title: "Meta Ads",
    question: "How does Perplexity IT manage Meta ads?",
    intro:
      "Facebook and Instagram campaigns managed month to month, with a hard daily budget cap as a guardrail and reporting you can actually read.",
    points: [
      "Campaign setup, targeting, and creative",
      "Monthly management fee. Not a percentage of your spend",
      "Daily budget caps so spend never runs away",
      "Clear monthly reporting: what ran, what it cost, what it brought in",
    ],
  },
  "google-ads": {
    id: "google-ads",
    title: "Google Ads",
    question: "What do Perplexity IT's Google Ads campaigns do?",
    intro:
      "Search and Performance Max campaigns that put you in front of people actively looking for what you do, with budgets you control.",
    points: [
      "Search campaigns for high-intent local keywords",
      "Performance Max and Local Services campaigns",
      "Conversion tracking set up properly from day one",
      "Monthly management with transparent reporting",
    ],
  },
  "it-services": {
    id: "it-services",
    title: "IT Services",
    question: "What do Perplexity IT's IT services cover?",
    intro:
      "Managed IT for small businesses, from a systems engineer with 7+ years running Microsoft 365, Azure, and Entra ID for 1,000+ users. Available on-site to companies in Salt Lake County.",
    points: [
      "Microsoft 365 setup, migrations, and day-to-day administration",
      "Entra ID, Conditional Access, MFA, and identity security",
      "Intune device management and Windows Autopilot",
      "Azure VMs, storage, and networking",
      "Practical, plain-English support. No ticket black holes",
    ],
  },
  "email-migration": {
    id: "email-migration",
    title: "Email Migration",
    question: "Can Perplexity IT move our email to Microsoft 365?",
    intro:
      "Move your email to Microsoft 365 without losing a single message. 5000+ mailboxes migrated to Exchange Online with zero data loss, planned around your schedule.",
    points: [
      "Mailboxes, calendars, contacts, and shared mailboxes moved over",
      "Planned cutover. Your team keeps working through the move",
      "Outlook and phone setup for every user after the switch",
      "Done fully remotely. Available to businesses and individuals anywhere",
    ],
  },
  "managed-dmarc": {
    id: "managed-dmarc",
    title: "Managed DMARC",
    question: "What does Perplexity IT's Managed DMARC service do?",
    intro:
      "Stops anyone from sending email that looks like it came from your domain. Fake invoices, fake quotes, phishing links to your customers. Fixed without breaking your real mail.",
    points: [
      "Full domain scan: every service that sends mail as your business, mapped in one list",
      "SPF fixed: one clean record, under the 10-lookup limit",
      "DKIM turned on and aligned for every legitimate sender",
      "DMARC moved safely to full enforcement (p=reject) step by step over a few weeks. Never rushed, so invoices and password resets keep flowing",
      "Monthly report: who sent as your domain, what passed, what was blocked",
      "Spoofing alerts when a new unknown sender appears",
    ],
    note: "It stops spoofing of your own domain. It does not stop phishing from other domains or a compromised mailbox, and enforcement takes weeks of report data, not a day.",
  },
  "ai-chatbot": {
    id: "ai-chatbot",
    title: "AI Chatbot",
    question: "What is Perplexity IT's AI chatbot?",
    intro:
      "A chatbot on your website that answers customer questions 24/7. Trained on your own business info, so it gives your answers, not generic ones.",
    points: [
      "Trained on your services, prices, hours, and FAQs",
      "Answers visitors any time. Nights, weekends, holidays",
      "Captures leads: name, phone, and what they need",
      "Hands off to you whenever a question is beyond it",
      "Lives on your website. No app for customers to install",
    ],
    note: "Try it. The chat button at the bottom left of this page is a live demo of the chatbot we build for businesses and individuals.",
  },
  "ai-phone-receptionist": {
    id: "ai-phone-receptionist",
    title: "AI Phone Receptionist",
    question: "How does Perplexity IT's AI phone receptionist work?",
    intro:
      "An AI agent that answers your business phone with a natural voice, 24/7. No call goes unanswered, even when you are busy, closed, or with another customer.",
    points: [
      "Answers every call, any time of day",
      "Takes booking details (name, number, preferred time) and sends them to you",
      "Takes messages and sends them straight to you",
      "Answers common questions: hours, location, services, prices",
      "You set the script and the answers. It only says what you tell it to",
    ],
  },
};

export default function Services() {
  return (
    <div className="container">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />
      <div className="page-head">
        <p className="eyebrow">Services</p>
        <h1>What we do</h1>
        <p>
          Nine services in three groups, one person accountable. Every
          engagement starts with a conversation. Book a call and we will
          scope it together.
        </p>
      </div>

      {PILLARS.map((pillar) => (
        <section key={pillar.id} aria-labelledby={`${pillar.id}-heading`}>
          <div className="page-head" style={{ paddingTop: 48 }}>
            <p className="eyebrow">{pillar.outcome}</p>
            <h2 id={`${pillar.id}-heading`} style={{ fontSize: "clamp(26px, 3.4vw, 34px)" }}>
              {pillar.title}
            </h2>
            <p>{pillar.blurb}</p>
          </div>
          {pillar.services.map((id) => {
            const s = SERVICES_DETAIL[id];
            return (
              <section
                className="service-block"
                id={s.id}
                key={s.id}
                aria-labelledby={`${s.id}-heading`}
              >
                <h2 id={`${s.id}-heading`}>{s.title}</h2>
                <h3 className="service-question">{s.question}</h3>
                <p>{s.intro}</p>
                <ul>
                  {s.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                {s.note && <p className="service-note">{s.note}</p>}
              </section>
            );
          })}
        </section>
      ))}

      <section className="section" aria-labelledby="compare-heading">
        <div className="section-head">
          <p className="eyebrow">Why one person</p>
          <h2 id="compare-heading">One-person company vs. a big agency</h2>
          <p>
            Agencies are a fine fit for some businesses. Here is how working
            with Perplexity IT is different.
          </p>
        </div>
        <div className="compare-wrap">
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col">How it works</th>
                <th scope="col">Perplexity IT</th>
                <th scope="col">A typical big agency</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Who does the work</th>
                <td>You talk to Nabin, the person doing the work</td>
                <td>You usually talk to an account manager</td>
              </tr>
              <tr>
                <th scope="row">Replies</th>
                <td>Direct email, usually the same day</td>
                <td>Through a ticket queue or account manager</td>
              </tr>
              <tr>
                <th scope="row">Pricing</th>
                <td>Flat quotes before work starts; monthly plans you can cancel anytime</td>
                <td>Retainers and hourly billing are common</td>
              </tr>
              <tr>
                <th scope="row">Ownership</th>
                <td>You own your website, ad accounts, and data</td>
                <td>Varies. Some agencies hold the keys</td>
              </tr>
              <tr>
                <th scope="row">Decisions</th>
                <td>One person decides, so changes happen fast</td>
                <td>Decisions pass through layers</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 32 }}>
        <div className="contact-card">
          <h2>Need one of these, or all nine?</h2>
          <p>
            Email me with what you are looking for and I will reply
            with next steps and a flat quote.
          </p>
          <a className="btn btn-black" href={MAILTO}>
            Book a call &rarr;
          </a>
        </div>
        <p className="last-updated">Last updated: December 11, 2026</p>
      </section>
    </div>
  );
}
