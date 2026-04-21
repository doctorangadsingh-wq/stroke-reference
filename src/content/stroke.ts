export type StrokeSectionKey =
  | "classification"
  | "acute_ischaemic"
  | "acute_haemorrhagic"
  | "workup"
  | "ward"
  | "consent_peg"
  | "consent_ngt";

export type StrokeContentBlock =
  | { kind: "image"; title: string; hint?: string; src?: string }
  | { kind: "callout"; variant: "danger" | "info" | "warning"; title: string; body: string }
  | { kind: "card"; title: string; body?: string; bullets?: string[]; badges?: Array<{ variant: "dose" | "critical" | "timeframe" | "route"; text: string }> }
  | { kind: "kv"; title: string; rows: Array<{ label: string; value: string }> };

export type StrokeSection = {
  key: StrokeSectionKey;
  title: string;
  subtitle?: string;
  blocks: StrokeContentBlock[];
};

export const strokeSections: Record<StrokeSectionKey, StrokeSection> = {
  classification: {
    key: "classification",
    title: "Classification & Diagnostics",
    subtitle: "Use Bamford classification diagram.",
    blocks: [
      { kind: "image", title: "Bamford classification diagram", hint: "Replace with your preferred diagram later", src: "/images/bamford1.png" },
      { kind: "card", title: "Stroke classification", body: "Use Bamford classification diagram." },
    ],
  },
  acute_ischaemic: {
    key: "acute_ischaemic",
    title: "Acute Management (Ischaemic)",
    blocks: [
      { kind: "image", title: "NICE CKS flow chart", hint: "Add flow chart image later" },
      {
        kind: "card",
        title: "Ischaemic stroke",
        bullets: ["NICE CKS flow chart", "Thrombolysis", "Mechanical thrombectomy (MT)", "Derby note: MT cases go to QMC then return to RDH almost immediately post-MT"],
      },
      {
        kind: "card",
        title: "Antiplatelet plan",
        badges: [
          { variant: "dose", text: "Aspirin 300mg" },
          { variant: "route", text: "PO/PR" },
          { variant: "timeframe", text: "for 14 days" },
          { variant: "dose", text: "then Clopidogrel 75mg OD lifelong" }
        ],
      },
      {
        kind: "card",
        title: "TIA and minor ischaemic strokes (DAPT)",
        bullets: [
          "Load: Aspirin 300mg + Clopidogrel 300mg STAT",
          "Then: Aspirin 75mg OD + Clopidogrel 75mg OD for 21 days",
          "Then: Clopidogrel 75mg OD lifelong",
        ],
      },
      {
        kind: "kv",
        title: "Restarting DOAC (typical timing)",
        rows: [
          { label: "TIA", value: "restart after 1 day" },
          { label: "Minor stroke", value: "restart after 3 days" },
          { label: "Moderate stroke", value: "restart after 6 days" },
          { label: "Severe stroke", value: "restart after 12–14 days" },
        ],
      },
      {
        kind: "callout",
        variant: "info",
        title: "After DOAC restart",
        body: "Once DOAC is restarted, these patients usually continue only DOAC (Aspirin/DAPT will be stopped).",
      },
      {
        kind: "callout",
        variant: "warning",
        title: "Haemorrhagic stroke + anticoagulation",
        body: "Neuro-radiology + stroke MDT discussion to consider risks of restarting (bleeding vs clot prevention).",
      },
    ],
  },
  acute_haemorrhagic: {
    key: "acute_haemorrhagic",
    title: "Acute Management (Haemorrhagic)",
    blocks: [
      { kind: "image", title: "BP lowering algorithm", hint: "Add your preferred algorithm image later" },
      { kind: "callout", variant: "danger", title: "Critical", body: "Stop anticoagulants." },
      {
        kind: "card",
        title: "BP target",
        bullets: [
          "Manage BP aiming for <140/90",
          "Aim to reduce BP at steady rate, not exceeding 15mmHg per 15 mins",
          "BP lowering methods also apply in haemorrhagic stroke",
        ],
      },
      {
        kind: "card",
        title: "IV Labetalol",
        bullets: [
          "Bolus IV labetalol 10–20mg STAT doses; can be repeated",
          "If rebound hypertension with boluses: consider labetalol infusion",
          "Infusion IV labetalol 1–4mg/min (60–240mg/hr); maximum 300mg in 24 hours",
        ],
      },
      {
        kind: "card",
        title: "GTN",
        bullets: ["GTN patch: start at 5mg", "GTN infusion: 0.6mg–10mls/hr"],
      },
    ],
  },
  workup: {
    key: "workup",
    title: "Post-Stroke Workup",
    blocks: [
      { kind: "image", title: "Workup overview", hint: "Add a workup diagram later" },
      {
        kind: "card",
        title: "Ischaemic stroke",
        bullets: [
          "Carotid doppler – ICA stenosis → CEA",
          "Echo – vegetations, structural heart disease",
          "72 hr holter – AF",
          "Young stroke bloods – ANA, ANCA, Complement C3/C4, dsDNA, ENA, cardiolipin antibodies, β2 glycoprotein, lupus anticoagulant, HIV, Hep B/C, syphilis screen",
          "Bubble echo – PFO",
          "Particularly in young strokes with HTN – renal artery doppler",
        ],
      },
      {
        kind: "card",
        title: "Haemorrhagic stroke",
        bullets: ["MRI Head – CAA", "CTA/MRA – vascular malformations"],
      },
    ],
  },
  ward: {
    key: "ward",
    title: "Ward Duties & Discharge",
    blocks: [
      { kind: "image", title: "Ward workflow", hint: "Add a ward workflow image later" },
      {
        kind: "card",
        title: "Common jobs as resident on stroke",
        bullets: [
          "Requesting post-stroke investigations",
          "Consenting for NGT + PEG",
          "ReSPECT form discussions",
          "Updating family (often asked: if speech/weakness will improve; discharge destination)",
          "Reviewing worsening neurology",
        ],
      },
      {
        kind: "card",
        title: "Discharge destinations",
        bullets: [
          "Home",
          "Home with Early Supported Discharge (ESD) – ongoing rehab at home",
          "Stroke rehab unit (SRU)",
          "Care/nursing home",
        ],
      },
    ],
  },
  consent_peg: {
    key: "consent_peg",
    title: "PEG Consent",
    blocks: [
      { kind: "image", title: "PEG procedure diagram", hint: "Add a PEG illustration later" },
      {
        kind: "card",
        title: "Description",
        bullets: [
          "Feeding tube placed endoscopically by gastroenterologist.",
          "OGD procedure: flexible tube with camera; light shone through stomach area to ensure safe position.",
          "Small slit in skin; tube fed through slit and stomach wall.",
          "Internal bumper sits inside stomach to keep tube in place.",
          "Uses local anaesthesia and sedation.",
          "PEG can be removed if swallow improves.",
        ],
      },
      {
        kind: "card",
        title: "Indications",
        bullets: [
          "Enteral feeding route",
          "Route for nutrition and medications",
          "Avoidance of aspiration pneumonia",
          "Long term option (compared with NG tube)",
        ],
      },
      {
        kind: "card",
        title: "Risks/side effects",
        bullets: [
          "Bleeding",
          "Infection (most commonly aspiration pneumonia)",
          "Perforation",
          "Reaction to/side effects of local anaesthesia",
          "Procedure failure",
        ],
      },
      {
        kind: "card",
        title: "Preparation for procedure",
        bullets: [
          "Usually guided by Nutrition team",
          "If INFARCT: hold clopidogrel 7 days prior; start aspirin 75mg OD until procedure",
          "If indicated: prophylaxis LMWH allowed but hold evening-before dose",
          "Bloods 1–3 days prior: FBC, U+E, clotting (INR); delay if acutely unwell",
          "Consent: if no capacity, Best Interests/MCA form completion required",
        ],
      },
    ],
  },
  consent_ngt: {
    key: "consent_ngt",
    title: "NGT Insertion Consent",
    blocks: [
      { kind: "image", title: "NGT insertion diagram", hint: "Add an NGT illustration later" },
      {
        kind: "card",
        title: "Description",
        bullets: [
          "Feeding tube placed through nose and sits in the stomach",
          "Bypasses muscles affected by stroke",
          "Short term solution post-stroke",
          "Used for up to 4–6 weeks then long-term feeding can be discussed (PEG vs risk feeding)",
        ],
      },
      {
        kind: "card",
        title: "Indication",
        bullets: [
          "Enteral route bypassing muscles affected by stroke",
          "Route for nutrition + medications",
          "Avoidance of aspiration pneumonia",
        ],
      },
      {
        kind: "card",
        title: "Risks/side effects",
        bullets: [
          "Agitation (may require use of mittens)",
          "Nose/throat discomfort",
          "Misplacement",
          "Tube blockage/displacement",
        ],
      },
    ],
  },
};

