// src/utils/MirrorAPI.ts

export const MirrorAPI = {
  alpha: {
    getAssessment: async () => {
      const res = await fetch('/api/v1/mirror/alpha');
      if (!res.ok) throw new Error('Failed to fetch Mirror Alpha data');
      return res.json(); // 返回 JSON 对象
    },
  },
};

