import { Glyph, Instrument } from "./FieldMarks";
import React, { useState, useEffect } from "react";
import cases from "./cases.json";
import { CTA, track, download } from "./ui";
import { Stats } from "./Home";
function read(k) {
  try {
    return JSON.parse(localStorage.getItem(k) || "[]");
  } catch {
    return [];
  }
}
export function Demo() {
  const missing = location.pathname.endsWith("042");
  const r = cases.records[missing ? 1 : 0],
    key = "ctp.review." + r.case_id;
  const [history, setH] = useState(() => read(key));
  const [source, setSource] = useState(missing ? 1 : 5),
    [message, msg] = useState(""),
    [reset, ask] = useState(false);
  const d = history.at(-1)?.event || "awaiting_reviewer";
  const label = {
    awaiting_reviewer: "Awaiting reviewer",
    confirmed_for_pack: "Confirmed for pack",
    left_open: "Left open",
  }[d];
  const s = r.sources[source];
  useEffect(() => {
    track("demo_start", { entry_surface: "workbench" });
  }, []);
  function decide(event) {
    if (missing && event === "confirmed_for_pack") return;
    const h = [
      ...history,
      { at: new Date().toISOString(), actor: r.reviewer, event },
    ];
    setH(h);
    try {
      localStorage.setItem(key, JSON.stringify(h));
      msg("Decision saved on this device.");
    } catch {
      msg("Decision saved for this visit.");
    }
    track("reviewer_interaction", { action_type: event });
  }
  function exportCase() {
    download(r.case_id + "-simulated.json", {
      ...r,
      decision: d,
      history: [r.history[0], ...history],
      export_status: "exported_" + d,
      next_action:
        d === "confirmed_for_pack"
          ? "Controls manager to review the pack."
          : missing
            ? r.next_action
            : "Analyst to review the dated rule and any exceptions.",
    });
    msg("Example record exported.");
    track("reviewer_interaction", { action_type: "export" });
  }
  return (
    <section className="section demo">
      <div className="sectionhead">
        <div>
          <small className="eyebrow">Demo · simulated data</small>
          <h1>Pay Premium Review</h1>
        </div>
        <CTA href="/demo/account" plain>
          Simulated buyer account
        </CTA>
      </div>
      <div className="queue">
        {cases.records.map((c, i) => (
          <a
            className={r.case_id === c.case_id ? "selected" : ""}
            key={c.case_id}
            href={"/demo/cases/" + c.case_id}
          >
            <small><Glyph name={i ? "time" : "premium"}/>{c.case_id}</small>
            <b>{i ? "Missing clock-out" : "Night premium query"}</b>
          </a>
        ))}
      </div>
      <div className="casehead">
        <small className="eyebrow">
          {r.case_id} · North Annex / Packing · W-17
        </small>
        <h2>
          {missing
            ? "A clock-out is missing."
            : "Which rate applied to this shift?"}
        </h2>
        <p>{r.proposed_finding}</p>
        <Stats pending={missing} />
        <p>
          {missing
            ? "Actual worked duration is unknown."
            : "Posted: 8 h × 2,00 Kč. Reviewed: 8 h × 3,00 Kč. All amounts are premium only."}
        </p>
      </div>
      <div className="casebody">
        <section>
          <h3>Source evidence</h3>
          <div className="sourcelist">
            {r.sources.map((v, i) => (
              <button
                aria-pressed={source === i}
                key={v.id}
                onClick={() => {
                  setSource(i);
                  track("reviewer_interaction", {
                    action_type: "inspect_source",
                  });
                }}
              >
                {v.id}
              </button>
            ))}
          </div>
          <div className="excerpt">
            <small className="eyebrow">
              <Glyph name="agreement"/>{s.type.replaceAll("_", " ")} · {new Intl.DateTimeFormat("cs-CZ", { timeZone: "UTC" }).format(new Date(s.date))}
            </small>
            <h3>{s.id}</h3>
            <p>{s.excerpt}</p>
          </div>
          <Instrument kind={missing ? "time" : "premium"}/>
          <h4>AI-supported suggestion</h4>
          <p>
            {r.match_basis}{" "}
            {missing
              ? "The scheduled end cannot establish worked hours."
              : "The shift began after version 2 took effect. Inspect AG-07-v2 and CR-041 before deciding."}
          </p>
        </section>
        <section className="decision">
          <small className="eyebrow"><Glyph name="pilot"/>Reviewer decision</small>
          <h3>{label}</h3>
          <p>Assigned to {r.reviewer}, payroll analyst.</p>
          <p>
            {missing
              ? r.gap
              : "Check the dated clause and the controls review for an approved exception."}
          </p>
          {!missing && (
            <button
              className="button"
              disabled={d === "confirmed_for_pack"}
              onClick={() => decide("confirmed_for_pack")}
            >
              Confirm finding for pack
            </button>
          )}
          <button
            className="secondary"
            disabled={d === "left_open"}
            onClick={() => decide("left_open")}
          >
            {missing ? "Leave open · request clock-out" : "Leave open"}
          </button>
          <button className="textlink" onClick={exportCase}>
            Export example record ↓
          </button>
          <div role="status">{message}</div>
        </section>
      </div>
      <details className="history" open>
        <summary>Decision history</summary>
        <p>17. 11. 2026 · Assigned to {r.reviewer}</p>
        {history.map((h, i) => (
          <p key={i}>
            {new Date(h.at).toLocaleString("cs-CZ", { timeZone: "Europe/Prague" })} · {h.actor} ·{" "}
            {h.event.replaceAll("_", " ")}
          </p>
        ))}
      </details>
      <button className="textlink" onClick={() => ask(true)}>
        Reset this sample
      </button>
      {reset && (
        <div className="excerpt">
          <p>Clear this case’s decisions on this device?</p>
          <button
            className="secondary"
            onClick={() => {
              localStorage.removeItem(key);
              setH([]);
              ask(false);
              msg("Sample reset.");
            }}
          >
            Reset case
          </button>{" "}
          <button className="secondary" onClick={() => ask(false)}>
            Cancel
          </button>
        </div>
      )}
      <p className="note">
        Fictional local workspace. Payroll staff authorize corrections in their
        payroll system.
      </p>
    </section>
  );
}
export function Account() {
  return (
    <section className="section">
      <small className="eyebrow">Demo · simulated data</small>
      <h1>Alder Quay Services</h1>
      <p>A simulated buying conversation for Pay Premium Review.</p>
      <div className="score">
        {Object.entries({
          "Budget owner": "Mira Lane · Payroll operations director",
          Operator: "Dev Moss · Payroll controls manager",
          Baseline: "Worksheet joins across roster, clock and payroll exports",
          "Proposed scope":
            "One night rule, North Annex packing, three periods",
          "Data permission": "Requested · awaiting data owner",
          "Quote and signed scope": "Pending",
          "Next action": "Review baseline and authorization with the sponsor",
        }).map(([a, b]) => (
          <div key={a}>
            <b>{a}</b>
            <span>{b}</span>
          </div>
        ))}
      </div>
      <CTA href="/demo">Open case workbench</CTA>
    </section>
  );
}
