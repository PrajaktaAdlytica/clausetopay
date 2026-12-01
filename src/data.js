export const products = [
  {
    slug: "agreement-map",
    name: "Agreement Map",
    art: "agreement",
    role: "Payroll controls manager",
    job: "Find the rule in force.",
    description:
      "Inspect the approved agreement, eligibility conditions and rate that applied when the shift began.",
    input: "Effective-dated agreements",
    output: "A verified rule version",
    proof: "AG-07 · §4.2",
    detail:
      "Version 1 covered October at 2 Kč an hour. Version 2 took effect on 1 November at 3 Kč. A controls manager confirms the cited clause before a reviewer uses the rate.",
  },
  {
    slug: "shift-reconciliation",
    name: "Shift Reconciliation",
    art: "reconcile",
    role: "Timekeeping specialist",
    job: "Match the shift across systems.",
    description:
      "Trace the approved roster, clock events and payroll line to the same worker and pay period.",
    input: "Roster, punches and pay lines",
    output: "A supported shift match",
    proof: "S-041 → C-041 → P-041",
    detail:
      "An approved worker mapping links R-17, B-17 and P-17. Matching site and start time support the suggestion. A missing clock-out leaves the worked duration unresolved.",
  },
  {
    slug: "pay-premium-review",
    name: "Pay Premium Review",
    art: "premium",
    role: "Payroll analyst",
    job: "Explain the difference.",
    description:
      "Compare the posted premium with a calculation under the reviewed agreement.",
    input: "Linked shift and approved rule",
    output: "An adjudicated comparison",
    proof: "8 h × 3,00 Kč = 24,00 Kč",
    detail:
      "Eight eligible hours produced a 16 Kč posted premium. Under the November rule the same hours produce 24 Kč. Open the clause and check exceptions before recording the finding.",
  },
  {
    slug: "payroll-correction-pack",
    name: "Payroll Correction Pack",
    art: "pack",
    role: "Payroll controls manager",
    job: "Hand over the evidence.",
    description:
      "Carry source references, calculations, open questions and the reviewer’s decision into a handoff.",
    input: "Reviewed case and decision",
    output: "Versioned evidence record",
    proof: "NS-041 · review manifest",
    detail:
      "A confirmed finding can enter a correction pack. An incomplete case exports its gap and owner. Payroll staff authorize any pay change in their own system.",
  },
];
export const steps = [
  [
    "Approved roster",
    "The shift begins at ten.",
    "The approved roster assigns W-17 to North Annex packing from 22:00 on 4 November to 06:00 the next morning.",
    "S-041 · Approved 3. 11.",
    "floor",
  ],
  [
    "Clock events",
    "Two sources agree.",
    "Both punches support eight hours. The reviewed worker mapping connects the badge and roster identifiers.",
    "C-041 · Exported 5. 11.",
    "reconcile",
  ],
  [
    "Agreement version",
    "One date changes the rate.",
    "Payroll cites the October rate. Clause 4.2 assigns the rate in effect on the shift start date. On 4 November that rate was 3 Kč an hour.",
    "AG-07 v2 · Effective 1. 11.",
    "agreement",
  ],
  [
    "Reviewed handoff",
    "A person makes the call.",
    "The reviewer checks for an approved exception and records a decision. Only payroll staff authorize a correction.",
    "P-041 · Posted 16. 11.",
    "pack",
  ],
];
export const useCases = [
  [
    "Night premium query",
    "Follow a posted amount back to eligible hours and an approved rate.",
    "premium",
    "/demo/cases/NS-041",
  ],
  [
    "Agreement change",
    "Compare the effective dates before choosing a rule version.",
    "agreement",
    "/products/agreement-map",
  ],
  [
    "Missing clock-out",
    "Keep the case open and assign the missing punch to timekeeping.",
    "reconcile",
    "/demo/cases/NS-042",
  ],
];
export const faq = [
  [
    "What records does the pilot need?",
    "Effective-dated agreements, reviewed rules and authorized, pseudonymized schedule, clock and payroll exports for one team. The public demo uses fictional records.",
  ],
  [
    "Who can authorize a correction?",
    "Payroll staff authorize a correction within the employer’s payroll system. The preview only records a local review decision.",
  ],
  [
    "What if the timesheet is incomplete?",
    "The reviewer leaves the finding open, names the missing evidence and assigns follow-up to timekeeping.",
  ],
  [
    "How is the evaluation priced?",
    "The pilot receives a separate quote after discovery. The proposed annual license is a 54 000 CZK hypothesis based on employee population and policies.",
  ],
];
