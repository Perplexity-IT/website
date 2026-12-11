"use client";

import { useMemo, useState } from "react";
import { EMAIL, PILLARS, SERVICES } from "../lib/site";

const serviceById = Object.fromEntries(SERVICES.map((s) => [s.id, s]));

const BUSINESS_TYPES = [
  "Local service business (roofing, landscaping, cleaning, trades)",
  "Restaurant, cafe, or retail shop",
  "Professional services (law, accounting, real estate, clinic)",
  "Online business or e-commerce",
  "Personal site or portfolio",
  "Something else",
];

const GOALS = [
  "Get more calls and leads",
  "Sell products or services online",
  "Look professional and trustworthy",
  "Replace an old website",
  "Fix email or IT problems",
  "Something else",
];

const TIMELINES = [
  "As soon as possible",
  "This month",
  "Next 1 to 2 months",
  "Just exploring for now",
];

const STEP_LABELS = ["What you need", "About your business", "Your contact"];

export default function LaunchEstimator() {
  const [step, setStep] = useState(1);
  const [selected, setSelected] = useState([]);
  const [businessType, setBusinessType] = useState(BUSINESS_TYPES[0]);
  const [goal, setGoal] = useState(GOALS[0]);
  const [timeline, setTimeline] = useState(TIMELINES[1]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  const brief = useMemo(() => {
    const picks =
      selected.length > 0
        ? selected.map((id) => serviceById[id].title).join(", ")
        : "Not sure yet";
    return `Hi Nabin,

I want a Perplexity IT project quote.

Services I am interested in: ${picks}
Business type: ${businessType}
Website goal: ${goal}
Timeline: ${timeline}

Name: ${name || "[your name]"}
Email: ${email || "[your email]"}
Anything else: ${notes || "-"}

Please reply with next steps.`;
  }, [selected, businessType, goal, timeline, name, email, notes]);

  const emailValid = email.includes("@") && email.includes(".");
  const canSend = name.trim().length > 0 && emailValid;

  function toggle(id) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    setCopied(false);
  }

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const mailtoHref = `mailto:${EMAIL}?subject=${encodeURIComponent(
    "Perplexity IT project quote"
  )}&body=${encodeURIComponent(brief)}`;

  return (
    <div className="estimator-card">
      <div className="estimator-main">
        <p className="eyebrow">Get a quote</p>
        <h3>Build your brief in three steps</h3>
        <p>
          Pick what you need, tell me a little about your business, and the
          brief opens in your email ready to send. No account, no form
          stored anywhere. Your email app sends it.
        </p>

        <div
          className="est-steps"
          aria-label={`Step ${step} of 3: ${STEP_LABELS[step - 1]}`}
        >
          {STEP_LABELS.map((label, i) => {
            const n = i + 1;
            const state =
              n === step ? "active" : n < step ? "done" : "";
            return (
              <span key={label} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                <span className={`est-step-dot ${state}`} aria-hidden="true">
                  {n < step ? "✓" : n}
                </span>
                <span className={`est-step-label ${state}`}>{label}</span>
              </span>
            );
          })}
        </div>

        {step === 1 && (
          <div>
            {PILLARS.map((pillar) => (
              <div key={pillar.id}>
                <p className="est-group-label">{pillar.title}</p>
                <div className="estimator-options" aria-label={pillar.title}>
                  {pillar.services.map((id) => {
                    const s = serviceById[id];
                    const active = selected.includes(id);
                    return (
                      <button
                        key={s.id}
                        type="button"
                        className={
                          active
                            ? "estimator-pill active"
                            : "estimator-pill"
                        }
                        aria-pressed={active}
                        onClick={() => toggle(s.id)}
                      >
                        {s.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
            <p className="estimator-note">
              Pick one or more. Not sure yet? Leave it blank and say so in
              step 3.
            </p>
            <div className="est-nav">
              <button
                type="button"
                className="btn btn-black"
                onClick={() => setStep(2)}
              >
                Continue &rarr;
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <label className="est-field">
              What kind of business is it?
              <select
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
              >
                {BUSINESS_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
            <label className="est-field">
              What do you want the website or project to do?
              <select value={goal} onChange={(e) => setGoal(e.target.value)}>
                {GOALS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </label>
            <label className="est-field">
              When do you want to start?
              <select
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
              >
                {TIMELINES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
            <div className="est-nav">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setStep(1)}
              >
                &larr; Back
              </button>
              <button
                type="button"
                className="btn btn-black"
                onClick={() => setStep(3)}
              >
                Continue &rarr;
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <label className="est-field">
              Your name
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Smith"
                autoComplete="name"
              />
            </label>
            <label className="est-field">
              Your email
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@yourbusiness.com"
                autoComplete="email"
              />
            </label>
            <label className="est-field">
              Anything else <span className="optional">(optional)</span>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Your current website, what you like or dislike, anything Nabin should know."
              />
            </label>
            {!canSend && (
              <p className="est-hint">
                Add your name and email to send the brief.
              </p>
            )}
            <div className="est-nav">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setStep(2)}
              >
                &larr; Back
              </button>
              {canSend ? (
                <a className="btn btn-black" href={mailtoHref}>
                  Send by email &rarr;
                </a>
              ) : (
                <button type="button" className="btn btn-black" disabled aria-disabled="true">
                  Send by email &rarr;
                </button>
              )}
              <button
                type="button"
                className="btn btn-outline"
                onClick={copyBrief}
              >
                {copied ? "Brief copied" : "Copy brief"}
              </button>
            </div>
            {copied ? <p className="copy-toast">Brief copied</p> : null}
            <p className="estimator-note" style={{ marginTop: 16 }}>
              Perplexity IT quotes one flat price before work starts. No
              price list. What you are quoted is what you pay. You own the
              site and accounts, and monthly help can be cancelled anytime.
            </p>
          </div>
        )}
      </div>

      <div className="brief-box">
        <h4>Your brief</h4>
        <pre>{brief}</pre>
        <p className="estimator-note">
          This is what Nabin receives. Nothing is sent until you press
          &ldquo;Send by email&rdquo; and your own email app opens.
        </p>
      </div>
    </div>
  );
}
