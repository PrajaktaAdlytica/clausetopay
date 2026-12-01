import { CompanyContact } from "./Press";
import React, { useState } from "react";
import { Pic, download, track } from "./ui";
import { products } from "./data";
export function Intake({ mode }) {
  const pilot = mode === "pilot",
    contact = mode === "contact";
  const [done, set] = useState(null);
  const [follow, F] = useState("");
  function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    set(data);
    track("intake_draft", { surface: mode });
    window.scrollTo(0, 0);
  }
  return (
    <section className="section formpage split">
      <div>
        <small className="eyebrow">
          {pilot ? "Paid evaluation" : contact ? "Contact" : "Guided demo"}
        </small>
        <h1>
          {pilot
            ? "Which rule should we test?"
            : contact
              ? "What would you like to review?"
              : "Walk through a pay review."}
        </h1>
        <p>
          {pilot
            ? "One team. One premium rule. Three closed periods. Confirm your scope, funding owner and data permissions."
            : contact
              ? "Share a walkthrough question, partner inquiry or feedback."
              : "Choose a product and the question you want to explore with a payroll reviewer."}
        </p>
        {contact && <CompanyContact />}
        <Pic art={pilot ? "premium" : "pack"} />
        {pilot && (
          <div className="source">
            Pilot quote pending · Annual license hypothesis 54 000 CZK
          </div>
        )}
      </div>
      <div className="formbox">
        {done ? (
          <>
            <small className="eyebrow">Local preview</small>
            <h2>Your brief is ready.</h2>
            <p>
              Download your summary for the discovery conversation. It has not
              been transmitted.
            </p>
            <button
              className="button"
              onClick={() => download("evaluation-summary.json", done)}
            >
              Download summary ↓
            </button>
            <button className="textlink" onClick={() => set(null)}>
              Start a new brief
            </button>
          </>
        ) : (
          <form onSubmit={submit}>
            <h3>{contact ? "Your message" : "Your evaluation brief"}</h3>
            <p className="note">
              Preview form · Creates a local summary. Please use no wage records
              or employee identifiers.
            </p>
            {["Organization", "Role"].map((l) => (
              <label key={l}>
                {l}
                <input name={l} required />
              </label>
            ))}
            <label>
              Product interest
              <select
                name="Product interest"
                defaultValue={
                  products.find(
                    (p) =>
                      p.slug ===
                      new URLSearchParams(location.search).get("offer"),
                  )?.name || "Pay Premium Review"
                }
              >
                {products.map((p) => (
                  <option key={p.slug}>{p.name}</option>
                ))}
                <option>Full platform</option>
              </select>
            </label>
            <label>
              {contact ? "Message" : "Rule, team and current process"}
              <textarea name="Context" required rows="3" />
            </label>
            {pilot && (
              <>
                <label>
                  Data permission
                  <select name="Permission">
                    <option>Unconfirmed</option>
                    <option>Requested</option>
                    <option>Authorized by data owner</option>
                  </select>
                </label>
                <label>
                  Budget owner and reviewer
                  <input
                    name="Review roles"
                    placeholder="Role or name, if known"
                  />
                </label>
              </>
            )}
            <label>
              Follow-up preference
              <select
                required
                value={follow}
                onChange={(e) => F(e.target.value)}
                name="Follow-up"
              >
                <option value="">Choose a preference</option>
                <option>Contact me about this inquiry</option>
                <option>Summary only</option>
              </select>
            </label>
            <label>
              Work email {follow === "Summary only" ? "(optional)" : ""}
              <input
                type="email"
                name="Work email"
                required={follow !== "Summary only"}
              />
            </label>
            <button className="button">Prepare local summary ↗</button>
          </form>
        )}
      </div>
    </section>
  );
}
