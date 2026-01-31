// next-i18next.config.js
const isDev = process.env.NODE_ENV === 'development';

function buildDetection() {
  const det = {
    order: ['cookie', 'header', 'querystring'],
    caches: ['cookie'],
    // 其它 detection 选项按需加入，但不要写 undefined
  };
  const cd = process.env.NEXT_PUBLIC_I18N_COOKIE_DOMAIN; // 可选
  if (cd && cd.trim()) {
    det.cookieDomain = cd.trim(); // 只有有值才添加
  }
  return det;
}

// 彻底避免 undefined：把所有 undefined 删除
function stripUndefined(obj) {
  return JSON.parse(JSON.stringify(obj));
}

const config = {
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de', 'zh'],
  },
  reloadOnPrerender: isDev,
  
  defaultNS: 'common',
  ns: ['common', 'home', 'header', 'footer'],
  detection: buildDetection(),
};

module.exports = stripUndefined(config);
