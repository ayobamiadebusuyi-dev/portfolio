/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import "./portfolio.css";
import {
  person,
  stats,
  projects,
  inDevelopment,
  testimonials,
  caseStudies,
  howIWork,
  about,
  primeTechDemo,
} from "../lib/portfolio-data";

export const metadata: Metadata = {
  title: `${person.name} | ${person.title}`,
  description: person.intro,
};

const wa = (text: string) =>
  `https://wa.me/${person.whatsappNumber}?text=${encodeURIComponent(text)}`;

export default function Page() {
  return (
    <main className="pf" id="top">
      <nav className="pf-nav">
        <div className="pf-wrap">
          <strong>{person.name}</strong>
          <a href="#work">Work</a>
          <a href="#case-studies">Case studies</a>
          <a href="#demos">Demos</a>
          <a href="#hire">Hire me</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section>
        <div className="pf-wrap pf-hero">
          <div className="pf-hero-text">
          <div className="pf-eyebrow">
            {person.title} · {person.stack}
          </div>
          <h1>{person.headline}</h1>
          <p className="pf-muted">{person.intro}</p>
          <p className="pf-muted">
            {person.status} · {person.location}
          </p>
          <div className="pf-row">
            <a className="pf-btn primary" href={person.cv}>
              Download CV
            </a>
            <a
              className="pf-btn ghost"
              href={wa("Hi Ayobami, I saw your portfolio.")}
            >
              WhatsApp me
            </a>
            <a className="pf-btn ghost" href={person.github}>
              GitHub
            </a>
            {person.linkedin && (
              <a className="pf-btn ghost" href={person.linkedin}>
                LinkedIn
              </a>
            )}
          </div>
          </div>
          <img
            className="pf-photo"
            src="/photo.jpg"
            alt={`Portrait of ${person.name}`}
            width={640}
            height={640}
          />
        </div>
      </section>

      <section>
        <div className="pf-wrap">
          <h2>Live in production</h2>
          <div className="pf-stats">
            {stats.map((s) => (
              <div className="pf-stat" key={s.label}>
                <b>{s.value}</b>
                <span className="pf-muted">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="work">
        <div className="pf-wrap">
          <h2>Selected work</h2>
          <p className="pf-muted">
            Each product is built around how Nigerian businesses actually
            operate: cash and transfers, power cuts, shared phones, and staff
            with different levels of access.
          </p>
          <div className="pf-grid">
            {projects.map((p) => (
              <article className="pf-card" key={p.name}>
                <h3>{p.name}</h3>
                <div className="pf-muted">{p.tagline}</div>
                {p.link && (
                  <p>
                    <a href={p.link.href}>{p.link.label}</a>
                  </p>
                )}
                <ul>
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <div className="pf-stack">{p.stack}</div>
                {p.images.length > 0 && (
                  <div className="pf-shots">
                    {p.images.map((im) => (
                      <figure key={im.src}>
                        <img src={im.src} alt={`${p.name}: ${im.caption}`} />
                        <figcaption>{im.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="pf-wrap">
          <h2>Currently building</h2>
          <p className="pf-muted">
            Designed and planned, not yet released. The shipped products are
            above.
          </p>
          <div className="pf-grid two">
            {inDevelopment.map((d) => (
              <article className="pf-card" key={d.name}>
                <h3>{d.name}</h3>
                <div className="pf-muted">{d.status}</div>
                <p>{d.description}</p>
                <div className="pf-stack">{d.stack}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="pf-wrap">
          <h2>What customers say</h2>
          <div className="pf-grid two">
            {testimonials.map((t) => (
              <blockquote className="pf-quote" key={t.name}>
                <p>“{t.quote}”</p>
                <span className="pf-muted">
                  {t.name}
                  {t.role ? `, ${t.role}` : ""}
                </span>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section id="case-studies">
        <div className="pf-wrap">
          <h2>Case studies</h2>
          <div className="pf-grid two">
            {caseStudies.map((c) => (
              <article className="pf-card" key={c.title}>
                <h3>{c.title}</h3>
                <p>
                  <strong>Problem.</strong> {c.problem}
                </p>
                <p>
                  <strong>Decision.</strong> {c.decision}
                </p>
                <p>
                  <strong>Why it matters.</strong> {c.why}
                </p>
                {"link" in c && c.link && (
                  <p>
                    <a href={c.link.href}>{c.link.label}</a>
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="pf-wrap">
          <h2>How I work</h2>
          <ul>
            {howIWork.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="demos">
        <div className="pf-wrap">
          <h2>Try the demos</h2>
          <p className="pf-muted">
            Everything in the demos is made-up data, so please don&apos;t enter
            real names or phone numbers.
          </p>
          <div className="pf-grid two">
            <div className="pf-card">
              <h3>SkoolPad</h3>
              <p className="pf-muted">
                Open the site and tap &quot;Try the Live Demo&quot;. No signup
                needed.
              </p>
              <a className="pf-btn primary" href="https://skoolpad.com.ng">
                Open SkoolPad
              </a>
            </div>
            <div className="pf-card">
              <h3>Lodge Lite</h3>
              <p className="pf-muted">
                Message me and I will send you demo access to a front-desk
                account.
              </p>
              <div className="pf-row" style={{ marginTop: 0 }}>
                <a
                  className="pf-btn primary"
                  href={wa("Hi Ayobami, please send me Lodge Lite demo access.")}
                >
                  Request demo access
                </a>
                <a className="pf-btn ghost" href="https://app.lodgelite.com.ng/login">
                  Open Lodge Lite
                </a>
              </div>
            </div>
            <div className="pf-card">
              <h3>Prime Tech</h3>
              <p className="pf-muted">
                Open the demo and sign in with the login below. It has sample
                sales, stock with IMEI numbers, debts and a daily cash close, and it
                resets every night.
              </p>
              <p>
                Email: <strong>{primeTechDemo.email}</strong>
                <br />
                Password: <strong>{primeTechDemo.password}</strong>
              </p>
              <a className="pf-btn primary" href={primeTechDemo.url}>
                Open Prime Tech demo
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="hire">
        <div className="pf-wrap">
          <h2>Work with me</h2>
          <div className="pf-grid two">
            <div className="pf-card">
              <h3>For employers</h3>
              <p>
                Full-stack TypeScript on Next.js and Postgres, with Prisma,
                authentication, payments, background jobs, CI on GitHub Actions
                and production monitoring with Sentry. I have also shipped a
                React Native app and run my own products end to end. I am
                looking for remote software development roles.
              </p>
              <a className="pf-btn primary" href={person.cv}>
                Download CV
              </a>
            </div>
            <div className="pf-card">
              <h3>For clients</h3>
              <p>
                Management systems for hotels, schools and shops, online
                payments with Paystack, and mobile apps. I scope it, build it,
                deploy it and train your staff.
              </p>
              <a
                className="pf-btn primary"
                href={wa("Hi Ayobami, I have a project I'd like to discuss.")}
              >
                Discuss a project
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="about">
        <div className="pf-wrap pf-about">
          <img
            className="pf-photo-about"
            src="/photo-about.jpg"
            alt={`${person.name}, full-stack developer based in Benin City`}
            width={640}
            height={640}
          />
          <div>
            <h2>About</h2>
            <p>{about}</p>
          </div>
        </div>
      </section>

      <footer id="contact">
        <div className="pf-wrap">
          <h2>Contact</h2>
          <p>
            WhatsApp{" "}
            <a href={wa("Hi Ayobami, I saw your portfolio.")}>
              {person.phoneDisplay}
            </a>{" "}
            · <a href={`mailto:${person.email}`}>{person.email}</a> ·{" "}
            <a href={person.github}>GitHub</a>
            {person.linkedin && (
              <>
                {" "}
                · <a href={person.linkedin}>LinkedIn</a>
              </>
            )}
          </p>
          <p>© 2026 {person.name}</p>
        </div>
      </footer>
    </main>
  );
}