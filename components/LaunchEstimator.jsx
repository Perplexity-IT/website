"use client";

import { useMemo, useState } from "react";
import { EMAIL } from "../lib/site";

const OPTIONS = [
  { id: "motion", label: "Signature motion", agency: 4200 },
  { id: "seo", label: "SEO setup", agency: 900 },
  { id: "ai", label: "AI chatbot", agency: 1800 },
  { id: "ads", label: "Ads launch setup", agency: 1500 },
];

export default function LaunchEstimator() {
  const [selected, setSelected] = useState(["motion", "seo"]);
  const [copied, setCopied] = useState(false);

  const agencyTotal = useMemo(
    () =>
      10000 +
      OPTIONS.filter((o) => selected.includes(o.id)).reduce(
        (sum, o) => sum + o.agency,
        0
      ),
    [selected]
  );

  const brief = useMemo(() => {
    const picks = OPTIONS.filter((o) => selected.includes(o.id))
      .map((o) => o.label)
      .join(", ");
    return `Hi Nabin,\n\nI want a Perplexity IT project quote.\n\nBusiness:\nWebsite goal:\nServices I am interested in: ${picks || "Website"}\nTimeline:\nBudget range:\n\nPlease reply with next steps.`;
  }, [selected]);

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

  return (
    <div className="estimator-card">
      <div className="estimator-main">
        <p className="eyebrow">Quote comparison</p>
        <h3>Agency-style scope vs. one accountable builder</h3>
        <p>
          Pick the pieces you want. The agency number is an illustrative
          comparison for a premium build; Perplexity IT quotes one flat price
          before work starts.
        </p>
        <div className="estimator-options" aria-label="Project options">
          {OPTIONS.map((o) => {
            const active = selected.includes(o.id);
            return (
              <button
                key={o.id}
                type="button"
                className={active ? "estimator-pill active" : "estimator-pill"}
                aria-pressed={active}
                onClick={() => toggle(o.id)}
              >
                {o.label} · ${o.agency.toLocaleString()}
              </button>
            );
          })}
        </div>
        <div className="estimator-total">
          <span>Illustrative agency total</span>
          <strong>${agencyTotal.toLocaleString()}</strong>
        </div>
        <p className="estimator-note">
          Perplexity IT: flat quote confirmed on a call, you own the site and
          accounts, monthly help can be cancelled anytime.
        </p>
      </div>
      <div className="brief-box">
        <h4>Copyable project brief</h4>
        <pre>{brief}</pre>
        <div className="brief-actions">
          <button type="button" className="btn btn-black" onClick={copyBrief}>
            {copied ? "Brief copied" : "Copy this brief"}
          </button>
          <a
            className="btn btn-outline"
            href={`mailto:${EMAIL}?subject=${encodeURIComponent(
              "Perplexity IT project quote"
            )}&body=${encodeURIComponent(brief)}`}
          >
            Email it
          </a>
        </div>
        {copied ? <p className="copy-toast">Brief copied</p> : null}
      </div>
    </div>
  );
}
