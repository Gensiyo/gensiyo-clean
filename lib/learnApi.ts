// src/lib/learnApi.ts
export const LearnAPI = {
  alpha: {
    async getTasks() {
      const r = await fetch('/api/v1/learn/alpha');
      return r.json();
    },
    async submit(payload: unknown) {
      const r = await fetch('/api/v1/learn/alpha', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      return r.json();
    },
  },
  beta: {
    async getTasks() {
      const r = await fetch('/api/v1/learn/beta');
      return r.json();
    },
    async submit(payload: unknown) {
      const r = await fetch('/api/v1/learn/beta', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      return r.json();
    },
  },
  pro: {
    async getTasks() {
      const r = await fetch('/api/v1/learn/pro');
      return r.json();
    },
    async submit(payload: unknown) {
      const r = await fetch('/api/v1/learn/pro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      return r.json();
    },
  },
  enterprise: {
    async getTasks() {
      const r = await fetch('/api/v1/learn/enterprise');
      return r.json();
    },
    async submit(payload: unknown) {
      const r = await fetch('/api/v1/learn/enterprise', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      return r.json();
    },
  },
};

