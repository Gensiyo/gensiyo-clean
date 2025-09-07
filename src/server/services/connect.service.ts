// src/server/services/connect.service.ts

export const ConnectService = {
  getOverview() {
    return [
      {
        key: 'community',
        title: 'Community',
        brief: '公共社区：分享镜像洞察、训练方法、复盘模板。',
      },
      {
        key: 'market',
        title: 'Market',
        brief: '认知工具/模板/课程的轻市场（占位）。',
      },
      {
        key: 'mylab',
        title: 'MyLab',
        brief: '个人实验室：把训练、复盘、知识节点沉淀为作品。',
      },
    ];
  },

  // 占位数据
  getCommunityFeed() {
    return [
      { id: 'post1', author: 'Ava', title: '我的决策偏好校准', likes: 12, comments: 3 },
      { id: 'post2', author: 'Leo', title: '系统性思维 8 周计划', likes: 21, comments: 4 },
    ];
  },

  getMarketItems() {
    return [
      { id: 'tpl1', name: '复盘模板卡片', price: 0 },
      { id: 'tpl2', name: '元认知训练日历', price: 9.9 },
    ];
  },

  getMyLabSummary() {
    return {
      drafts: 2,
      published: 5,
      followers: 88,
    };
  },
};

