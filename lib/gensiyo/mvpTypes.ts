export type Locale = "en" | "de" | "zh";

/** 0..10 slider values */
export type Scale010 = number;

export type MVPStateVector = {
  S: Scale010;    // Stability
  I: Scale010;    // Insight
  DFL: Scale010;  // Decision Freedom Latitude
};

export type MVPUInputs = {
  u_learning: Scale010;
  u_dialogue: Scale010;
  u_protocol: Scale010;
  u_recovery: Scale010;
};

export type MVPSigmaShocks = {
  s_tasks: Scale010;
  s_info: Scale010;
  s_deadline: Scale010;
  s_event: Scale010;
};

/** Minimal early warning signals (MVP) */
export type MVPVSignals = {
  V2: Scale010; // Narrative Diversity
  V4: Scale010; // Feedback Integration
};

export type MVPCheckin = MVPStateVector & MVPUInputs & MVPSigmaShocks & MVPVSignals;

export type MVPCategory = "state" | "input" | "shock" | "signals";

export type FieldKey = keyof MVPCheckin;

export type FieldDef = {
  key: FieldKey;
  category: MVPCategory;
  /** i18n path like: mvp.fields.S.label */
  labelKey: string;
  helpKey: string;
  min?: number; // default 0
  max?: number; // default 10
  step?: number; // default 1
};

export type UpdateParams = {
  dt?: number;     // default 1 (day)
  alpha?: number;  // U weight
  beta?: number;   // gradient weight
  gamma?: number;  // shock weight
};

export type UpdateResult = {
  nextX: MVPStateVector;
  dX: MVPStateVector;
  aggregates: {
    U: number;
    G: number;      // gradient magnitude proxy
    Sigma: number;
    Risk: number;   // approx: Sigma - S
  };
  warnings: Array<{
    code: "HIGH_RISK" | "LOCKIN_RISK" | "LOW_DFL" | "FAST_DECISION";
    severity: "info" | "warn" | "danger";
    messageKey: string; // i18n key
  }>;
};

