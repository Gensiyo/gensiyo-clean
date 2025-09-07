// src/lib/connectApi.ts
export const ConnectAPI = {
  async getCommunityFeed() {
    const r = await fetch('/api/v1/connect/community');
    return r.json();
  },
  async getMarketItems() {
    const r = await fetch('/api/v1/connect/market');
    return r.json();
  },
  async getMyLabSummary() {
    const r = await fetch('/api/v1/connect/mylab');
    return r.json();
  },
};

