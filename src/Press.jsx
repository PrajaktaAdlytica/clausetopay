import React from "react";
import { Pic } from "./ui";

export const pressPath = "/news/gama-vc-investment";

export function CompanyContact() {
  return <address className="company-contact">
    Vysočina Region<br />CZECHIA<br />
    <span>hello@clausetopay.com</span>
  </address>;
}

export function FundingNotice({ article }) {
  return <aside className="funding-notice" aria-label="Funding announcement">
    <time dateTime="2026-02-10">10. 2. 2026</time>
    <span>ClauseToPay announces USD 875,000 in funding from GAMA VC.</span>
    {!article && <a href={pressPath}>Read the announcement ↗</a>}
  </aside>;
}

export function PressArticle() {
  return <article className="section press-article">
    <div><small className="eyebrow">Company news · Funding</small>
      <h1>GAMA VC invests USD 875,000 in ClauseToPay</h1>
      <p><time dateTime="2026-02-10">10. 2. 2026</time> · Vysočina Region, Czechia</p>
      <p>ClauseToPay announced USD 875,000 in funding from GAMA VC. The company develops tools for payroll teams investigating differences between shift records and the premiums recorded on a payslip.</p>
      <h2>Behind a shift premium</h2>
      <p>A roster and a time clock can agree on the hours worked while payroll applies a different version of an agreement. ClauseToPay’s public walkthrough follows one fictional overnight shift through both calculations. An analyst can inspect the dated clause, record a finding and export the evidence for payroll review.</p>
      <p>The proposed evaluation covers one team, one premium rule and three closed pay periods. A named reviewer compares the findings against the employer’s current review process. Payroll staff retain responsibility for authorizing corrections.</p>
      <p><a href="/demo">Inspect the fictional shift</a> · <a href="https://gamavc.com/">Visit GAMA VC</a></p>
      <CompanyContact />
    </div><Pic art="clock" alt="Illustrated time clock on the packing floor" />
  </article>;
}
