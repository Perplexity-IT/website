import Link from "next/link";
import { MARK_SRC } from "../lib/images";
import { EMAIL, LINKEDIN, SERVICES } from "../lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <img
              className="footer-mark"
              src={MARK_SRC}
              alt=""
              width={44}
              height={44}
            />
            <p>
              Perplexity IT — web development, SEO, Meta ads, Google ads,
              email migration, AI chatbots, AI phone receptionists, and IT
              services for businesses and individuals worldwide, with on-site IT in Salt
              Lake County, Utah.
            </p>
            <p>
              Built and run by{" "}
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
              >
                Nabin Pokhrel
              </a>
              , Salt Lake City.
            </p>
          </div>
          <div>
            <h3>Services</h3>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link href={`/services#${s.id}`}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Company</h3>
            <ul>
              <li>
                <Link href="/about">About Nabin</Link>
              </li>
              <li>
                <Link href="/#plans">Pricing</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3>Contact</h3>
            <ul>
              <li>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
              <li>Salt Lake City, UT</li>
              <li>Serving clients worldwide</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Perplexity IT. All rights reserved.</span>
          <span>Last updated: November 23, 2026</span>
          <span>Built in Salt Lake City, Utah.</span>
          <span>
            Hero photo:{" "}
            <a
              href="https://commons.wikimedia.org/wiki/File:SLC_Skyline_2024.jpg"
              target="_blank"
              rel="noopener noreferrer"
            >
              SLC Skyline 2024
            </a>{" "}
            by Invictus323,{" "}
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noopener noreferrer"
            >
              CC BY 4.0
            </a>
            , via Wikimedia Commons.
          </span>
        </div>
      </div>
    </footer>
  );
}
