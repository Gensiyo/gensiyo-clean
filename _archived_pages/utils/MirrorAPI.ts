// src/utils/MirrorAPI.ts
export const MirrorAPI = {
  alpha: {
    async getAssessment() {
      const r = await fetch("/api/v1/mirror/alpha");
      if (!r.ok) throw new Error("Alpha GET failed");
      return r.json();
    },
    async submit(answers: Record<number, string> | string[]) {
      const r = await fetch("/api/v1/mirror/alpha", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      if (!r.ok) throw new Error("Alpha POST failed");
      return r.json();
    },
  },

  // ➕ 新增 Beta
  beta: {
    async getAssessment() {
      const r = await fetch("/api/v1/mirror/beta");
      if (!r.ok) throw new Error("Beta GET failed");
      return r.json();
    },
    async submit(answers: Record<number, string> | string[]) {
      const r = await fetch("/api/v1/mirror/beta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      if (!r.ok) throw new Error("Beta POST failed");
      return r.json();
    },
  },

  // 预留：pro / enterprise 可用同样模式补齐
  pro: {
    async getAssessment() {
      const r = await fetch("/api/v1/mirror/pro");
      if (!r.ok) throw new Error("Pro GET failed");
      return r.json();
    },
    async submit(answers: Record<number, string> | string[]) {
      const r = await fetch("/api/v1/mirror/pro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      if (!r.ok) throw new Error("Pro POST failed");
      return r.json();
    },
  },

  enterprise: {
    async getAssessment() {
      const r = await fetch("/api/v1/mirror/enterprise");
      if (!r.ok) throw new Error("Enterprise GET failed");
      return r.json();
    },
    async submit(answers: Record<number, string> | string[]) {
      const r = await fetch("/api/v1/mirror/enterprise", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      if (!r.ok) throw new Error("Enterprise POST failed");
      return r.json();
    },
  },
};

export default MirrorAPI;

