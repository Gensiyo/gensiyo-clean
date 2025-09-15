// test/utils/renderWithI18n.tsx
import React from "react";
import { render } from "@testing-library/react";
import i18n from "i18next";
import { I18nextProvider, initReactI18next } from "react-i18next";

type Resources = {
  [lng: string]: {
    [ns: string]: Record<string, any>;
  };
};

const defaultResources: Resources = {
  en: {
    mirror: {
      hero: {
        title: "Gen-Cog Mirror™",
        subtitle: "This is more than a project—it’s a cognitive infrastructure for the future.",
        welcome: "Welcome to Gen-Cog Mirror™. This is the gateway to cognitive awareness.",
        cta_start: "Start Awareness",
        cta_mission: "Learn the Mission",
      },
      steps: {
        title: "From awareness to collaboration",
        subtitle: "See how you think → Train thinking → Build smarter decisions",
        learn_more: "Learn more",
        alpha: { icon: "🪞", title: "Alpha · Awareness", desc: "Identify patterns and biases." },
        beta: { icon: "🎯", title: "Beta · Metacognitive Training", desc: "Plan-Monitor-Evaluate-Adjust." },
        pro: { icon: "🤝", title: "Pro/Enterprise · Collaborative Intelligence", desc: "AI coach and cognitive maps." },
      },
      versions: {
        title: "Choose your Mirror version",
        subtitle: "From self-awareness to organizational intelligence",
        alpha: { name: "Alpha", badge: "Free", desc: "Awareness engine", cta: "Start" },
        beta: { name: "Beta", badge: "New", desc: "Daily training + Feedback", cta: "Enter" },
        pro: { name: "Pro", badge: "Hot", desc: "AI coach + Maps", cta: "Request Trial" },
        enterprise: { name: "Enterprise", badge: "SLA", desc: "Team cognition + Strategy", cta: "Contact Sales" },
      },
      roadmap: {
        title: "Join Us",
        desc: "The era where cognition is productivity is coming.",
        cta: "Try for Free",
      },
    },
    common: {},
  },
};

export function renderWithI18n(
  ui: React.ReactElement,
  {
    lng = "en",
    resources = defaultResources,
  }: { lng?: string; resources?: Resources } = {}
) {
  const instance = i18n.createInstance();
  instance.use(initReactI18next).init({
    lng,
    fallbackLng: "en",
    defaultNS: "mirror",
    resources,
    interpolation: { escapeValue: false },
  });

  return render(<I18nextProvider i18n={instance}>{ui}</I18nextProvider>);
}

