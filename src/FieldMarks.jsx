import React, {useEffect, useRef} from "react";

const routes = {products:"suite", solutions:"cases", results:"premium", sources:"agreement","request-demo":"demo","sign-in":"signin","agreement-map":"agreement","shift-reconciliation":"reconcile","pay-premium-review":"premium","payroll-correction-pack":"pack"};
export function Glyph({name = "agreement"}) {
  const key = name.split("?")[0].split("/").filter(Boolean).pop();
  const icons = ["agreement", "reconcile", "premium", "pack", "suite", "platform", "cases", "pricing", "signin", "pilot", "demo", "contact", "privacy", "about", "menu", "time"];
  const icon = routes[key] || (icons.includes(key) ? key : "demo");
  return <svg className="field-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true" focusable="false"><use href={"/brand/icons.svg#" + icon}/></svg>;
}

function Track({label, value, percent, brass = false}) {
  return <div className="field-track"><span>{label}</span><i><b style={{width:percent+"%"}} className={brass ? "brass" : ""}/></i><strong>{value}</strong></div>;
}
const legends = {agreement:"Rule register",reconcile:"Shift alignment",premium:"Premium ledger",pack:"Evidence manifest",pilot:"Replay scope",pricing:"License scope",time:"Clock register"};
export function Instrument({kind}) {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) { node.classList.add("entered"); observer.disconnect(); }
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <figure className="instrument" ref={ref}>
    <figcaption><Glyph name={kind}/><b>{legends[kind]}</b></figcaption>
    {kind === "premium" && <><Track label="Posted" value="16 Kč" percent={67} brass/><Track label="Expected" value="24 Kč" percent={100}/></>}
    {kind === "reconcile" && <><Track label="Roster" value="8 h" percent={100}/><Track label="Clock" value="8 h" percent={100}/></>}
    {kind === "agreement" && <div className="rate-strip"><div>1. 10.<strong>2 Kč / h</strong></div><div>1. 11.<strong>3 Kč / h</strong></div></div>}
    {kind === "time" && <div className="rate-strip"><div>Clock-in<strong>22:00</strong></div><div>Clock-out<strong>Missing</strong></div></div>}
    {["pack","pilot","pricing"].includes(kind) && <div className="field-stages">{({pack:["Sources","Rule","Decision"],pilot:["Period 1","Period 2","Period 3"],pricing:["Employees","Policies"]})[kind].map(t=><span key={t}><i/>{t}</span>)}</div>}
    <small>{({agreement:"AG-07 · Clause 4.2",reconcile:"S-041 / C-041 · 22:00–06:00 UTC",premium:"NS-041 · Eight eligible hours",pack:"NS-041 · Reviewer decision required",time:"C-042 · End time unresolved",pilot:"One team · One premium rule",pricing:"Annual employer or provider license"})[kind]}</small>
    { !["pilot","pricing"].includes(kind) && <small>Demo · Simulated data</small> }
  </figure>;
}
