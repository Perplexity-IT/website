import Link from "next/link";
import { EMAIL, FAQS, MAILTO, PROCESS_STEPS, SERVICES } from "../lib/site";
import { HERO_SRC } from "../lib/images";
import PlanCard from "../components/PlanCard";
import FAQ from "../components/FAQ";
import Reveal from "../components/Reveal";
import Icon from "../components/Icon";
import LaunchEstimator from "../components/LaunchEstimator";
import HeroAvatar from "../components/HeroAvatar";
import HeroSnow from "../components/HeroSnow";

export const metadata = {
  title: "Perplexity IT | Websites, SEO, Ads, AI & IT Services — Salt Lake City",
  description:
    "Perplexity IT builds fast websites, runs SEO and Meta + Google ad campaigns, migrates email to Microsoft 365, sets up managed DMARC email authentication, and sets up AI chatbots and AI phone receptionists for businesses and individuals worldwide — with on-site IT services in Salt Lake County, Utah.",
  alternates: { canonical: "/" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* ---------- hero ---------- */}
      <section
        className="hero hero-premium hero-demo hero-photo"
        style={{ backgroundImage: `url(${HERO_SRC})` }}
      >
        <HeroSnow />
        <div className="container hero-grid">
          <div className="hero-copy">
          <p className="hero-pill">
            <span className="hero-pill-dot" aria-hidden="true" />
            Salt Lake City · Serving clients worldwide
          </p>
          <h1 className="hero-title">
            <span>Get online.</span> <span>Get found.</span>{" "}
            <span className="hero-accent">Get customers.</span>
          </h1>
          <p className="lede">
            I&apos;m Nabin Pokhrel. I build fast websites for small
            businesses, run their Google and Meta ads, move their email
            to Microsoft 365, and set up AI chatbots and a phone
            receptionist that actually picks up the phone. I also lock
            down business email with managed DMARC, so nobody can send
            fake invoices from your domain. I work from Salt Lake City
            — mostly with local businesses, and remotely with anyone,
            anywhere. One person, me, from the first call to launch,
            and after.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-white btn-lg" href={MAILTO}>
              Book a call &rarr;
            </a>
          </div>
          <p className="hero-note">
            Flat quotes before any work starts · You own everything · No
            lock-in
          </p>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <HeroAvatar />
          </div>
        </div>
      </section>

      <div className="service-marquee" aria-hidden="true">
        <div className="service-marquee-track">
          {[...SERVICES, ...SERVICES].map((s, i) => (
            <span key={`${s.id}-${i}`}>{s.title}</span>
          ))}
        </div>
      </div>

      <section className="stats-band" aria-label="Perplexity IT at a glance">
        <div className="container stats-grid">
          <div>
            <strong>9</strong>
            <span>services under one roof</span>
          </div>
          <div>
            <strong>500+</strong>
            <span>mailboxes migrated to Microsoft 365</span>
          </div>
          <div>
            <strong>1</strong>
            <span>accountable partner, start to finish</span>
          </div>
        </div>
      </section>

      {/* ---------- services ---------- */}
      <section className="section" aria-labelledby="services-heading">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <p className="eyebrow">Services</p>
              <h2 id="services-heading">What I can do for your business</h2>
              <p>
                I do the work myself — your website, your rankings, your
                ads, your email, and your IT. No account managers, no
                hand-offs, no jargon.
              </p>
            </div>
          </Reveal>
          <div className="card-grid bento-grid">
            {SERVICES.map((s, i) => (
              <Reveal key={s.id} delay={(i % 3) * 80}>
                <article className="card card-hover">
                  <span className="card-icon" aria-hidden="true">
                    <Icon name={s.icon} size={26} />
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.short}</p>
                  <Link href={`/services#${s.id}`} className="card-link">
                    Learn more &rarr;
                  </Link>
                </article>
              </Reveal>
            ))}
            <Reveal delay={160}>
              <article className="card card-hover" style={{ background: "var(--blue)", borderColor: "var(--blue)" }}>
                <h3 style={{ color: "#fff" }}>Not sure where to start?</h3>
                <p style={{ color: "#d6e7f5" }}>
                  Tell me what you need. I&apos;ll tell you
                  honestly what will move the needle — and what won&apos;t.
                </p>
                <a href={MAILTO} className="card-link" style={{ color: "#fff" }}>
                  Book a call &rarr;
                </a>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- process ---------- */}
      <section className="section" aria-labelledby="process-heading">
        <div className="container">
          <Reveal>
            <div className="section-head center">
              <p className="eyebrow">How it works</p>
              <h2 id="process-heading">From first call to launch — in four steps</h2>
              <p>
                No surprises, no jargon. You always know what happens next.
              </p>
            </div>
          </Reveal>
          <ol className="process-grid">
            {PROCESS_STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 90} as="li" className="process-step">
                <span className="process-num" aria-hidden="true">
                  {s.n}
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section estimator-section" aria-labelledby="estimator-heading">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <p className="eyebrow">Start here</p>
              <h2 id="estimator-heading">Build your project brief</h2>
              <p>
                Choose the pieces you need, copy the brief, and send it over.
                No pressure, no fake numbers — just a clear first step.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <LaunchEstimator />
          </Reveal>
        </div>
      </section>

      {/* ---------- plans ---------- */}
      <section className="section section-alt" id="plans" aria-labelledby="plans-heading">
        <div className="container">
          <Reveal>
            <div className="plans-wrap">
              <div className="plans-copy">
                <p className="eyebrow">Pricing</p>
                <h2 id="plans-heading">Priced per project. No lock-in.</h2>
                <p>
                  Every project is different, so there&apos;s no one-size
                  price list here. Tell me what you need and I&apos;ll quote
                  a flat project price — or a simple monthly plan for ads and
                  ongoing work.
                </p>
                <ul>
                  <li>Flat quote before any work starts — no surprises</li>
                  <li>You own your website, your ad accounts, and your data</li>
                  <li>Monthly management you can cancel anytime</li>
                  <li>One person accountable, start to finish</li>
                </ul>
              </div>
              <PlanCard />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="section" aria-labelledby="faq-heading">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <p className="eyebrow">Questions</p>
              <h2 id="faq-heading">Before you ask</h2>
              <p>
                The things people usually ask first.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <div className="faq-wrap">
              <FAQ />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- final CTA ---------- */}
      <section className="cta-band" aria-labelledby="cta-heading">
        <div className="container">
          <div>
            <h2 id="cta-heading">Let&apos;s talk about your project.</h2>
            <p>
              Email {EMAIL} — I reply personally, usually the same day.
            </p>
          </div>
          <a className="btn btn-white btn-lg" href={MAILTO}>
            Book a call &rarr;
          </a>
        </div>
      </section>
    </>
  );
}
