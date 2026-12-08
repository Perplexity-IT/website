"use client";

import { useEffect, useRef } from "react";

// Snowflake cursor + light falling snow for the hero, to match the
// snowy Wasatch background. Both are cheap (transform-only) and do
// nothing on touch devices or with reduced motion. The native cursor
// is hidden over the hero ONLY once this component has mounted, so a
// failed load can never leave the visitor without a cursor.
const FLAKES = Array.from({ length: 24 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  size: 2 + (i % 3),
  fall: 9 + (i % 5) * 3,
  delay: -((i * 1.7) % 18),
  sway: 2.5 + (i % 4),
  opacity: 0.35 + ((i % 4) * 0.12),
}));

export default function HeroSnow() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const el = cursorRef.current;
    if (!el) return undefined;
    if (window.matchMedia("(pointer: coarse)").matches) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const hero = el.closest("section");
    if (!hero) return undefined;
    hero.classList.add("has-snowflake-cursor");

    const onMove = (event) => {
      el.style.opacity = "1";
      el.style.transform = `translate(${event.clientX - 13}px, ${event.clientY - 13}px)`;
    };
    const onLeave = () => { el.style.opacity = "0"; };
    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      hero.classList.remove("has-snowflake-cursor");
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      <div className="hero-snow" aria-hidden="true">
        {FLAKES.map((f, i) => (
          <span
            key={i}
            className="hero-snowflake"
            style={{
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              opacity: f.opacity,
              animationDuration: `${f.fall}s`,
              animationDelay: `${f.delay}s`,
            }}
          >
            <span
              className="hero-snowflake-sway"
              style={{ animationDuration: `${f.sway}s` }}
            />
          </span>
        ))}
      </div>
      <div ref={cursorRef} className="hero-cursor" aria-hidden="true">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
          <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
          <path d="M12 2l-1.6 2M12 2l1.6 2M12 22l-1.6-2M12 22l1.6-2" />
        </svg>
      </div>
    </>
  );
}
