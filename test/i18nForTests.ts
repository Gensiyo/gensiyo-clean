// test/i18nForTests.ts
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// 只放最小必须的 key，保证页面能渲染；后续可按需扩展或从文件加载
const resources = {
  en: {
    common: {
      site: { title: "Gensiyo", tagline: "Amplify your mind, create your future." }
    },
    mirror: {
      hero: {
        title: "Gen-Cog Mirror™",
        subtitle: "This is more than a project—it’s a cognitive infrastructure for the future.",
        welcome: "Welcome to Gen-Cog Mirror™. This is the gateway to cognitive awareness.",
        cta_start: "Start Awareness",
        cta_mission: "Learn the Mission"
      },
      steps: {
        title: "From awareness to collaboration",
        subtitle: "See how you think → Train thinking → Build smarter decisions",
        learn_more: "Learn more",
        alpha: { icon: "🪞", title: "Alpha · Awareness", desc: "Identify patterns and biases." },
        beta:  { icon: "🎯", title: "Beta · Metacognitive Training", desc: "Plan–Monitor–Evaluate–Adjust." },
        pro:   { icon: "🤝", title: "Pro/Enterprise · Collaboration", desc: "AI coach, cognitive maps, team insights." }
      },
      versions: {
        title: "Choose your Mirror edition",
        subtitle: "From self-awareness to organizational intelligence",
        alpha: { name: "Alpha", badge: "Free", desc: "Questionnaire + light tasks + profile", cta: "Start" },
        beta: { name: "Beta", badge: "New", desc: "Daily tasks + feedback + weekly report", cta: "Enter" },
        pro: { name: "Pro", badge: "Hot", desc: "AI Coach + Cognitive Map + Advanced Report", cta: "Request Trial" },
        enterprise: { name: "Enterprise", badge: "SLA", desc: "Team profile + decision review + strategy", cta: "Contact Sales" }
      },
      roadmap: {
        title: "Join Us",
        desc: "The era where cognition is productivity is coming.",
        cta: "Try for Free"
      }
    }
  }
};

// 重要：在测试启动时一次性 init
i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  ns: ["common", "mirror"],
  defaultNS: "common",
  interpolation: { escapeValue: false },
  returnObjects: true,
});

export default i18n;

