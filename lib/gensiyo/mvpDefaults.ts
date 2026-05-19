import type { MVPCheckin, MVPStateVector } from "./mvpTypes";

export const DEFAULT_X: MVPStateVector = { S: 5, I: 5, DFL: 5 };

export const DEFAULT_CHECKIN: MVPCheckin = {
  S: 5, I: 5, DFL: 5,
  u_learning: 5, u_dialogue: 5, u_protocol: 3, u_recovery: 5,
  s_tasks: 5, s_info: 5, s_deadline: 4, s_event: 2,
  V2: 5, V4: 5
};

