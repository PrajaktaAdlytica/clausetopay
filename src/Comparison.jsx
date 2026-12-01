import React, { useState } from "react";
import { CTA, Pic } from "./ui";
export function Comparison() {
  const [version, set] = useState(2);
  return (
    <section className="section comparison split">
      <div data-reveal="left">
        <small className="eyebrow">Rule comparison · NS-041</small>
        <h2>
          Hold the hours. <em>Change the rule.</em>
        </h2>
        <p>
          The shift began on 4 November. Compare both versions against the same
          eight eligible hours.
        </p>
        <div className="versionkeys">
          {[1, 2].map((v) => (
            <button key={v} aria-pressed={version === v} onClick={() => set(v)}>
              {v === 1 ? "October · v1" : "November · v2"}
            </button>
          ))}
        </div>
        <CTA plain href="/products/agreement-map">
          See Agreement Map
        </CTA>
      </div>
      <div className="chart" data-reveal="right">
        <div className="platehead">
          Premium only <span>DEMO · SIMULATED DATA</span>
        </div>
        <div className="chartmain">
          <span>Posted payroll premium</span>
          <div className="barrow">
            <div className="bar posted" />
            <b>16 Kč</b>
          </div>
          <span>Agreement version {version}</span>
          <div className="barrow">
            <div
              className="bar calculated"
              style={{ width: version === 2 ? "75%" : "50%" }}
            />
            <b>{version === 2 ? "24" : "16"} Kč</b>
          </div>
          <div className="charttotal" aria-live="polite">
            <span>8 hours × {version === 2 ? "3" : "2"},00 Kč</span>
            <strong>{version === 2 ? "+8,00 Kč" : "0,00 Kč"}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
