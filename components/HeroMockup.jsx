// Hero mockup: code-drawn laptop + phone frames showing REAL screenshots
// of the perplexityit.com homepage (rendered from the local build with
// headless Chromium — no stock mockups, no AI screens, no fake content).
import { MOCKUP_DESKTOP_SRC, MOCKUP_MOBILE_SRC } from "../lib/images";

export default function HeroMockup() {
  return (
    <div className="hero-mockup" aria-label="Perplexity IT website on a laptop and phone">
      <div className="mockup-laptop-screen">
        <img src={MOCKUP_DESKTOP_SRC} alt="Perplexity IT homepage on a laptop" />
      </div>
      <div className="mockup-laptop-base" aria-hidden="true" />
      <div className="mockup-phone">
        <img src={MOCKUP_MOBILE_SRC} alt="Perplexity IT homepage on a phone" />
      </div>
    </div>
  );
}
