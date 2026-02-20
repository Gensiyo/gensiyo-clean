import type { FieldDef } from "./mvpTypes";

export const MVP_FIELDS: FieldDef[] = [
  // State (X)
  { key: "S", category: "state", labelKey: "mvp.fields.S.label", helpKey: "mvp.fields.S.help" },
  { key: "I", category: "state", labelKey: "mvp.fields.I.label", helpKey: "mvp.fields.I.help" },
  { key: "DFL", category: "state", labelKey: "mvp.fields.DFL.label", helpKey: "mvp.fields.DFL.help" },

  // U inputs
  { key: "u_learning", category: "input", labelKey: "mvp.fields.u_learning.label", helpKey: "mvp.fields.u_learning.help" },
  { key: "u_dialogue", category: "input", labelKey: "mvp.fields.u_dialogue.label", helpKey: "mvp.fields.u_dialogue.help" },
  { key: "u_protocol", category: "input", labelKey: "mvp.fields.u_protocol.label", helpKey: "mvp.fields.u_protocol.help" },
  { key: "u_recovery", category: "input", labelKey: "mvp.fields.u_recovery.label", helpKey: "mvp.fields.u_recovery.help" },

  // Sigma shocks
  { key: "s_tasks", category: "shock", labelKey: "mvp.fields.s_tasks.label", helpKey: "mvp.fields.s_tasks.help" },
  { key: "s_info", category: "shock", labelKey: "mvp.fields.s_info.label", helpKey: "mvp.fields.s_info.help" },
  { key: "s_deadline", category: "shock", labelKey: "mvp.fields.s_deadline.label", helpKey: "mvp.fields.s_deadline.help" },
  { key: "s_event", category: "shock", labelKey: "mvp.fields.s_event.label", helpKey: "mvp.fields.s_event.help" },

  // V signals (MVP minimal)
  { key: "V2", category: "signals", labelKey: "mvp.fields.V2.label", helpKey: "mvp.fields.V2.help" },
  { key: "V4", category: "signals", labelKey: "mvp.fields.V4.label", helpKey: "mvp.fields.V4.help" }
];

