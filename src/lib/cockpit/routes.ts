
export const ROUTES = {
  mirror: {
    irm01: "/mirror/irm-01",
    irm02: "/mirror/irm-02",
    irm03: "/mirror/irm-03",
    irm04: "/mirror/irm-04", // ✅ IRM-04 入口最终以 mirror 为准
  },
  genInvest: {
    // irm04 这里建议不再提供，避免误用
    irm05: "/gen-invest/irm/irm-05",
    irm06: "/gen-invest/irm/irm-06",
    irm07: "/gen-invest/irm/irm-07",
    irm08: "/gen-invest/irm/irm-08",
  },
} as const;

