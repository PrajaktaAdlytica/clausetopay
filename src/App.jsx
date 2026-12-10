import { TeamPage } from "./Team.jsx";
import { FundingNotice, PressArticle, pressPath } from "./Press";
import { Glyph, Instrument } from "./FieldMarks";
import React, { useEffect } from "react";
import { Home, Story, Pricing, Cases } from "./Home";
import { Header, Footer, Motion, Pic, CardGrid, CTA, End, track } from "./ui";
import { products, steps } from "./data";
import { Demo, Account } from "./Demo";
import { Intake } from "./Forms";
function Intro({
  label,
  title,
  body,
  art,
  cta = "/demo",
  button = "Inspect the fictional shift",
}) {
  return (
    <div className="subhero split">
      <div data-reveal="left">
        <small className="eyebrow">{label}</small>
        <h1>{title}</h1>
        <p>{body}</p>
        <CTA href={cta}>{button}</CTA>
      </div>
      <Pic art={art} eager alt={label + " illustration"} />
    </div>
  );
}
function Product({ p }) {
  useEffect(() => {
    track("offer_view", { offer_slug: p.slug });
  }, [p]);
  return (
    <>
      <Intro
        label={p.name}
        title={p.job}
        body={p.description}
        art={p.art}
        cta={"/pilot?offer=" + p.slug}
        button="Discuss this offer"
      />
      <section className="section split">
        <div>
          <small className="eyebrow">{p.role}</small>
          <h2>
            Inside the <em>review.</em>
          </h2>
          <p>{p.detail}</p>
          <CTA
            href={
              "/demo/cases/" +
              (p.slug === "shift-reconciliation" ? "NS-042" : "NS-041")
            }
            plain
          >
            Open the evidence
          </CTA>
        </div>
        <div><Instrument kind={p.art}/><div className="score">
          {[
            ["Inputs", p.input],
            ["Source or output", p.proof],
            ["Handoff", p.output],
          ].map(([a, b]) => (
            <div key={a}>
              <b>{a}</b>
              <span>{b}</span>
            </div>
          ))}
        </div></div>
      </section>
      <section className="section suite">
        <h2>The product suite</h2>
        <CardGrid />
      </section>
    </>
  );
}
const articles = {
  about: [
    "About ClauseToPay",
    "Make a pay difference explainable to the next reviewer.",
    "A payroll analyst tracing an overnight premium may need records from several teams. This research-stage product brings those sources, the agreement and the human decision into a case.",
    "floor",
  ],
  trust: [
    "Trust & responsibilities",
    "Who can see the records, and who can act?",
    "A data owner authorizes representative records. The payroll controls manager verifies the rule, an analyst reviews the finding and payroll staff authorize any correction. Transfer, access and retention arrangements belong in a signed pilot scope.",
    "pack",
  ],
  privacy: [
    "Privacy · preview notice",
    "How preview data is handled.",
    "The public case files are fictional. Decisions stay in local browser storage. Reset a case from the workbench to clear its history. The intake creates a downloadable summary in your browser. Interaction counts are held for this browser session with no employee identifiers or form fields.",
    "agreement",
  ],
  terms: [
    "Preview terms",
    "Using the fictional workspace.",
    "This research-stage preview demonstrates a sample review. No payroll system is connected. Product scopes, commercial fit, pricing and integration remain subject to evaluation and agreement.",
    "pack",
  ],
  "sign-in": [
    "Evaluation workspace",
    "Access your evaluation.",
    "Workspace access is arranged during an approved evaluation. Explore the public demo, or contact the team to discuss access.",
    "reconcile",
  ],
  "why-change": [
    "The current process",
    "The hours match. The premium does not.",
    "A complaint can send an analyst from the payslip to the clock log, the shift roster and the agreement archive. Replay a closed query using the employer’s current tools to discover which steps still need manual work.",
    "floor",
  ],
};
function Results() {
  return (
    <>
      <Intro
        label="Evaluation scorecard"
        title="Measure the review itself."
        body="Replay three closed periods with the same records and scoring rules. Let a named analyst adjudicate the differences."
        art="premium"
        cta="/pilot"
        button="Scope a comparison"
      />
      <section className="section">
        <h2>The baseline comparison</h2>
        <div className="tablewrap">
          <table>
            <thead>
              <tr>
                <th>Measure</th>
                <th>What to record</th>
                <th>Current review</th>
                <th>Pilot</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Material differences", "Verified cases / eligible cases"],
                ["Review minutes", "Median active minutes per case"],
                [
                  "Incorrect rule matches",
                  "Wrong versions / adjudicated proposals",
                ],
                ["Open cases", "Missing evidence and owner"],
              ].map(([a, b]) => (
                <tr key={a}>
                  <th>{a}</th>
                  <td>{b}</td>
                  <td>Pending</td>
                  <td>Pending</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Before starting, agree on materiality, adverse outcomes and the
          threshold for proceeding. Record unresolved evidence separately.
        </p>
        <CTA href="/contact" plain>
          Share reviewer feedback
        </CTA>
      </section>
    </>
  );
}
function Page({ path }) {
  if (path === "/team") return <TeamPage />;
  if (path === pressPath || path === "/news") return <PressArticle />;
  if (path === "/") return <Home />;
  if (path === "/demo/account") return <Account />;
  if (["/demo", "/demo/cases/NS-041", "/demo/cases/NS-042"].includes(path))
    return <Demo />;
  if (path === "/products")
    return (
      <>
        <Intro
          label="Product suite"
          title="Four parts of a pay review."
          body="Start with the rule, connect the shift and compare the premium. Carry the reviewed finding into payroll."
          art="pack"
        />
        <section className="section">
          <CardGrid />
        </section>
      </>
    );
  if (path.startsWith("/products/")) {
    const p = products.find((p) => path.endsWith("/" + p.slug));
    if (p) return <Product p={p} />;
  }
  if (path === "/platform")
    return (
      <>
        <Intro
          label="Platform"
          title="One case holds the evidence."
          body="Proposed record matching and clause extraction give the analyst a starting point. The reviewed rule supplies the arithmetic."
          art="floor"
        />
        <Story />
        <End />
      </>
    );
  if (path === "/solutions")
    return (
      <>
        <Cases />
        <End />
      </>
    );
  if (path === "/pricing")
    return (
      <>
        <Pricing />
        <End />
      </>
    );
  if (path === "/results") return <Results />;
  if (["/pilot", "/contact", "/request-demo"].includes(path))
    return <Intake mode={path.slice(1)} />;
  if (path === "/sources")
    return (
      <section className="section readable">
        <small className="eyebrow">Market context</small>
        <Glyph name="agreement"/><h1>Sources and case material</h1>
        <p>
          Infor documents time and attendance rules, recalculation and
          retroactive adjustments. Discovery starts by comparing what the
          employer can already resolve.
        </p>
        <a
          className="textlink"
          href="https://www.infor.com/solutions/human-capital-management/workforce-management/time-attendance"
        >
          Infor Time and Attendance ↗
        </a>
        <p>
          The agreements, source IDs, employer and amounts in the preview were
          invented for the walkthrough.
        </p>
        <CTA href="/demo">Inspect the fictional case</CTA>
      </section>
    );
  const a = articles[path.slice(1)] || [
    "Page unavailable",
    "This page could not be found.",
    "Continue to the product suite or inspect the fictional case.",
    "agreement",
  ];
  return (
    <>
      <Intro label={a[0]} title={a[1]} body={a[2]} art={a[3]} />
      <section className="section split">
        <CTA href="/contact" plain>
          Contact the team
        </CTA>
        <CTA href="/trust" plain>
          Review responsibilities
        </CTA>
      </section>
    </>
  );
}
export function App() {
  const path = location.pathname.replace(/\/$/, "") || "/";
  useEffect(() => {
    document.title =
      (document.querySelector("h1,h2")?.innerText.replaceAll("\n", " ") ||
        "Pay premium review") + " | ClauseToPay";
  }, []);
  return (
    <>
      <Header />
      <main id="main">
        <FundingNotice article={path === pressPath || path === "/news"} />
        <Page path={path} />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
