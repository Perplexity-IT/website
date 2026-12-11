import Link from "next/link";
import { EMAIL, FAQS, MAILTO, PILLARS, PROCESS_STEPS, SERVICES } from "../lib/site";
import { HERO_SRC } from "../lib/images";
import PlanCard from "../components/PlanCard";
import FAQ from "../components/FAQ";
import Reveal from "../components/Reveal";
import Icon from "../components/Icon";
import LaunchEstimator from "../components/LaunchEstimator";
import HeroMockup from "../components/HeroMockup";
import HeroSnow from "../components/HeroSnow";

export const metadata = {
  title: "Perplexity IT | Websites, SEO, Ads, AI & IT Services, Salt Lake City",
  description:
    "Perplexity IT builds fast websites, runs SEO and Meta + Google ad campaigns, migrates email to Microsoft 365, sets up managed DMARC email authentication, and sets up AI chatbots and AI phone receptionists for businesses and individuals worldwide. On-site IT services in Salt Lake County, Utah.",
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

const serviceById = Object.fromEntries(SERVICES.map((s) => [s.id, s]));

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
            Websites. SEO. Email Delivery.{" "}
            <span className="hero-accent">AI.</span>
          </h1>
          <p className="hero-subline">
            We help Utah businesses get more customers and run better
            technology.
          </p>
          <ul className="hero-checklist">
            <li>Fast websites</li>
            <li>Google &amp; Meta Ads</li>
            <li>Email migration &amp; deliverability</li>
            <li>AI chatbots &amp; receptionists</li>
          </ul>
          <div className="hero-ctas">
            <a className="btn btn-white btn-lg" href={MAILTO}>
              Book a call &rarr;
            </a>
          </div>
          <p className="hero-note">
            Flat quotes before any work starts. You own everything. No
            lock-in.
          </p>
          </div>
          <div className="hero-visual">
            <HeroMockup />
          </div>
        </div>
      </section>

      {/* ---------- proof band ---------- */}
      <section className="proof-band" aria-label="Track record">
        <div className="container">
          <p className="proof-label">Proof, not promises</p>
          <div className="proof-grid">
            <div className="proof-stat">
              <strong>5000+</strong>
              <p>
                Mailboxes migrated to Microsoft 365 with zero data loss.
              </p>
            </div>
            <div className="proof-stat">
              <strong>Since 2019</strong>
              <p>
                Systems engineer at Les Olson in Salt Lake City, running
                Microsoft 365 for 1000+ users.
              </p>
            </div>
            <div className="proof-stat">
              <strong>Salt Lake County</strong>
              <p>
                On-site IT support where you work, plus remote service
                worldwide.
              </p>
            </div>
          </div>
          <p className="proof-note">
            Nabin&apos;s own track record from his systems engineering
            career. Not a client list.
          </p>
        </div>
      </section>

      {/* ---------- pillars ---------- */}
      <section className="section" aria-labelledby="services-heading">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <p className="eyebrow">What we do</p>
              <h2 id="services-heading">Three things, done properly</h2>
              <p>
                Nine services in three groups. Find the group that matches
                your problem and start there.
              </p>
            </div>
          </Reveal>
          {PILLARS.map((pillar, i) => (
            <article
              key={pillar.id}
              className={i % 2 === 1 ? "pillar pillar-flip" : "pillar"}
              aria-labelledby={`${pillar.id}-heading`}
            >
              <div className="pillar-copy">
                <span className="pillar-num" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3 id={`${pillar.id}-heading`}>{pillar.title}</h3>
                <p className="pillar-outcome">{pillar.outcome}</p>
                <p>{pillar.blurb}</p>
              </div>
              <div className="pillar-services">
                {pillar.services.map((id) => {
                  const s = serviceById[id];
                  return (
                    <div className="pillar-service" key={s.id}>
                      <span className="card-icon" aria-hidden="true">
                        <Icon name={s.icon} size={26} />
                      </span>
                      <div>
                        <h4>{s.title}</h4>
                        <p>{s.short}</p>
                        <Link href={`/services#${s.id}`} className="card-link">
                          Learn more &rarr;
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- pull-quote ---------- */}
      <section className="section" style={{ paddingTop: 8 }} aria-label="Why one person">
        <div className="container">
          <Reveal>
            <figure className="pull-quote">
              <span className="pull-quote-mark" aria-hidden="true">
                &ldquo;
              </span>
              <blockquote>
                You talk to the person doing the work. That is the whole
                business model.
              </blockquote>
              <figcaption>
                Nabin Pokhrel, founder of Perplexity IT
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* ---------- big agency vs Perplexity IT ---------- */}
      <section className="section section-alt" aria-labelledby="compare-heading">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <p className="eyebrow">Why one person</p>
              <h2 id="compare-heading">Big agency or Perplexity IT?</h2>
              <p>
                Agencies are a fine fit for some businesses. Here is how
                working with Perplexity IT is different.
              </p>
            </div>
          </Reveal>
          <Reveal>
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
          </Reveal>
        </div>
      </section>

      {/* ---------- process ---------- */}
      <section className="section" aria-labelledby="process-heading">
        <div className="container">
          <Reveal>
            <div className="section-head center">
              <p className="eyebrow">How it works</p>
              <h2 id="process-heading">From first call to launch, in four steps</h2>
              <p>
                You always know what happens next.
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

      {/* ---------- founder note ---------- */}
      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="founder-heading">
        <div className="container">
          <Reveal>
            <div className="founder">
              <div className="founder-grid">
                <div>
                  <p className="eyebrow">About Nabin</p>
                  <h2 id="founder-heading">Hi, I am Nabin.</h2>
                </div>
                <div>
                  <p>
                    I am a systems engineer in Salt Lake City. Since 2019 I
                    have run Microsoft 365 for more than 1,000 users at Les
                    Olson, and I run Perplexity IT on the side. Every client
                    works directly with me. I scope the work, build it, and
                    answer your emails.
                  </p>
                  <p>
                    One thing worth clearing up. Perplexity IT is my small
                    local IT company. It is not the Perplexity AI search
                    engine. We share a name and nothing else.
                  </p>
                  <p>
                    <Link href="/about" className="founder-link">
                      More about Nabin &rarr;
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- brief builder ---------- */}
      <section className="section estimator-section" aria-labelledby="estimator-heading">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <p className="eyebrow">Start here</p>
              <h2 id="estimator-heading">Build your project brief</h2>
              <p>
                Three quick steps, then the brief opens in your email ready
                to send. A clear first step, nothing more.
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
                  Every project is different, so there is no one-size
                  price list here. Tell me what you need and I will quote
                  a flat project price, or a simple monthly plan for ads and
                  ongoing work.
                </p>
                <ul>
                  <li>Flat quote before any work starts.</li>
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
              Email {EMAIL}. I reply personally, usually the same day.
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
