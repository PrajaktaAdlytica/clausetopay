import { TeamHome } from "./Team.jsx";
import { Glyph, Instrument } from "./FieldMarks";
import { Opening } from "./Opening";
import { Comparison } from "./Comparison";
import React, { useState, useEffect } from "react";
import { steps, faq, useCases } from "./data";
import { CTA, CardGrid, Pic, End } from "./ui";
export function Hero() {
  return (
    <section className="hero-scene">
      <Opening />
      <div className="floor-art">
        <Pic
          art="floor"
          eager
          alt="Architectural cutaway of North Annex packing floor showing a clock terminal, workers and the approved roster"
        />
      </div>
      <div className="hotspots">
        <a className="hot-clock" href="#stage1">
          <i /> Clock terminal
        </a>
        <a className="hot-roster" href="#stage0">
          <i /> Approved roster
        </a>
      </div>
      <div className="hero-copy">
        <div className="eyebrow">
          <i /> Shift pay reconciliation
        </div>
        <h1>
          {["The hours agree.", "Why is the premium", "different?"].map(
            (t, i) => (
              <span className="hero-line" key={t}>
                <span>{i === 2 ? <em>{t}</em> : t}</span>
              </span>
            ),
          )}
        </h1>
        <p>
          Follow one shift from the packing floor to the rule behind its pay.
        </p>
        <CTA href="/demo">Inspect the fictional shift</CTA>
      </div>
      <div className="hero-meta">
        <span>North Annex · Packing team</span>
        <span>4.–5. 11. 2026</span>
      </div>
      <a href="#review" className="scrollhint">
        Follow the evidence ↓
      </a>
    </section>
  );
}
export function Stats({ pending = false }) {
  return (
    <div className="stats">
      {[
        ["Posted", "16 Kč"],
        ["Reviewed", pending ? "—" : "24 Kč"],
        ["Difference", pending ? "—" : "+8 Kč"],
      ].map(([k, v]) => (
        <div key={k}>
          <small>{k}</small>
          <strong>{v}</strong>
        </div>
      ))}
    </div>
  );
}
function Summary() {
  return (
    <section id="review" className="summary split">
      <figure data-reveal="left">
        <Pic
          art="clock"
          alt="Detail of the time-clock terminal on the packing floor"
        />
        <figcaption>Clock terminal · North Annex</figcaption>
      </figure>
      <div data-reveal="right">
        <small className="eyebrow">NS-041 · DEMO · SIMULATED DATA</small>
        <h2>Pay Premium Review</h2>
        <Stats />
        <div className="summaryactions">
          <span className="status">Awaiting reviewer</span>
          <CTA href="/demo" plain>
            Inspect evidence
          </CTA>
        </div>
      </div>
    </section>
  );
}
export function Story() {
  const [active, set] = useState(0);
  useEffect(() => {
    const fn = () => {
      if (innerWidth < 800) return;
      const els = [...document.querySelectorAll(".story-step")];
      let i = els.findLastIndex(
        (e) => e.getBoundingClientRect().top < innerHeight * 0.62,
      );
      if (i >= 0) set(i);
    };
    window.addEventListener("scroll", fn, { passive: true });
    fn();
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <section className="section story" id="evidence">
      <div className="sectionhead">
        <div>
          <small className="eyebrow">The evidence trail</small>
          <h2>
            One shift. <em>Four records.</em>
          </h2>
        </div>
        <a
          className="textlink"
          href={location.pathname === "/platform" ? "#footer" : "#suite"}
        >
          Skip walkthrough ↓
        </a>
      </div>
      <div className="storygrid">
        <div className="story-visual">
          <div className="plate">
            <div className="platehead">
              North Annex <span>Evidence map</span>
            </div>
            <Pic key={active} art={steps[active][4]} alt={steps[active][0]} />
            <div className="stagekeys">
              {steps.map((s, i) => (
                <a
                  key={s[0]}
                  href={"#stage" + i}
                  aria-current={active === i ? "step" : undefined}
                >
                  {s[0]}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div>
          {steps.map(([ey, title, body, ref, art], i) => (
            <article
              id={"stage" + i}
              className={"story-step " + (active === i ? "active" : "")}
              key={ey}
            >
              <div data-reveal={i % 2 ? "right" : "up"}>
                <small className="eyebrow"><Glyph name={art}/>{ey}</small>
                <h3>{title}</h3>
                <p>{body}</p>
                <span className="source">{ref}</span>
              </div>
              <Pic art={art} className="mobileart" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Pricing() {
  return (
    <section className="section pricing">
      <div className="sectionhead">
        <div>
          <small className="eyebrow">Pilot & pricing</small>
          <h2>
            Start with <em>one rule.</em>
          </h2>
        </div>
        <p>
          Compare three closed pay periods against the way your team reviews
          them today.
        </p>
      </div>
      <div className="pricegrid">
        <article data-reveal="left">
          <small className="eyebrow">First paid evaluation</small>
          <h3>Scoped pilot</h3>
          <p>
            One team and one premium rule. Bring a budget owner, data owner and
            named reviewer.
          </p>
          <ul>
            <li>Authorized pseudonymized exports</li>
            <li>Agreed baseline and success threshold</li>
            <li>Separate quote after discovery</li>
          </ul>
          <Instrument kind="pilot"/><CTA>Scope the pilot</CTA>
        </article>
        <article data-reveal="right">
          <small className="eyebrow">Proposed annual license</small>
          <h3>
            54 000 CZK <small>/ year</small>
          </h3>
          <p>
            Employer or payroll-provider license, scoped by employee population
            and policies.
          </p>
          <ul>
            <li>Employer-specific reviewed rules</li>
            <li>Recurring site and schedule mappings</li>
            <li>Price hypothesis for buyer validation</li>
          </ul>
          <Instrument kind="pricing"/><CTA href="/request-demo" plain>
            Discuss your scope
          </CTA>
        </article>
      </div>
    </section>
  );
}
export function Cases() {
  return (
    <section className="section uses">
      <small className="eyebrow">Use cases</small>
      <h2>
        What brought this shift <em>back?</em>
      </h2>
      <div className="usegrid">
        {useCases.map(([n, d, a, u]) => (
          <a data-reveal="up" key={n} href={u}>
            <Pic art={a} />
            <h3>{n}</h3>
            <p>{d}</p><Instrument kind={a === "reconcile" ? "time" : a}/>
            <span className="textlink">Inspect example ↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}
export function Home() {
  return (
    <>
      <Hero />
      <Summary />
      <Story />
      <section id="suite" className="section suite">
        <div className="sectionhead">
          <div>
            <small className="eyebrow">Product suite</small>
            <h2>
              From agreement <em>to handoff.</em>
            </h2>
          </div>
          <p>
            Four separately scoped products for the work behind a pay review.
          </p>
        </div>
        <CardGrid />
      </section>
      <Comparison />
      <Cases />
      <section className="section split proof">
        <div data-reveal="left">
          <small className="eyebrow">Evaluation scorecard</small>
          <h2>
            What makes a review <em>worth repeating?</em>
          </h2>
          <p>
            Ask the same analyst to judge both methods on the same closed
            periods.
          </p>
          <CTA href="/results" plain>
            See the full scorecard
          </CTA>
        </div>
        <div className="score" data-reveal="right">
          {[
            "Verified material differences",
            "Active analyst minutes",
            "Incorrect rule matches",
          ].map((t) => (
            <div key={t}>
              <b><Glyph name={t.includes("minutes") ? "time" : t.includes("rule") ? "agreement" : "premium"}/>{t}</b>
              <span>Awaiting pilot</span>
            </div>
          ))}
          <a href="/contact">Share walkthrough feedback ↗</a>
        </div>
      </section>
      <Pricing />
      <section className="section split faq">
        <div>
          <small className="eyebrow">Review responsibilities</small>
          <h2>
            Before you <em>begin.</em>
          </h2>
          <Pic art="agreement" />
        </div>
        <div>
          {faq.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <TeamHome />
      <End />
    </>
  );
}
