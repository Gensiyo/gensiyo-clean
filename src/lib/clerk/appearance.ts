import { dark } from "@clerk/ui/themes";

export const gensiyoClerkAppearanceDark = {
  theme: dark,
  variables: {
    colorPrimary: "#67E8F9",
    colorBackground: "#0B0F1A",
    colorInputBackground: "#0F1522",
    colorText: "#FFFFFF",
    colorTextSecondary: "rgba(255,255,255,0.65)",
    colorNeutral: "rgba(255,255,255,0.12)",
    colorDanger: "#FDA4AF",
    borderRadius: "16px",
  },
  options: {
    socialButtonsPlacement: "bottom",
    socialButtonsVariant: "iconButton",
  },
  elements: {
    card: "shadow-none border border-white/10 bg-white/5",
    navbar: "border-r border-white/10",
    pageScrollBox: "bg-transparent",
    formButtonPrimary:
      "bg-cyan-400/10 text-cyan-100 border border-cyan-400/30 hover:bg-cyan-400/15 shadow-none",
    formFieldInput:
      "bg-[#0F1522] border border-white/10 text-white placeholder:text-white/30",
    footerActionLink: "text-cyan-200 hover:text-cyan-100",
    userProfileModePage: "bg-transparent",
    profileSectionPrimaryButton:
      "bg-cyan-400/10 text-cyan-100 border border-cyan-400/30 hover:bg-cyan-400/15 shadow-none",
    profileSectionSecondaryButton:
      "bg-white/5 text-white border border-white/10 hover:bg-white/10 shadow-none",
    badge: "border border-white/10 bg-white/5 text-white/70",
  },
} as const;

export const gensiyoClerkAppearanceLight = {
  variables: {
    colorPrimary: "#0891B2",
    colorBackground: "#F5F7FB",
    colorInputBackground: "#FFFFFF",
    colorText: "#111827",
    colorTextSecondary: "rgba(17,24,39,0.65)",
    colorNeutral: "rgba(17,24,39,0.12)",
    colorDanger: "#E11D48",
    borderRadius: "16px",
  },
  options: {
    socialButtonsPlacement: "bottom",
    socialButtonsVariant: "iconButton",
  },
  elements: {
    card: "shadow-none border border-slate-200 bg-white",
    navbar: "border-r border-slate-200",
    pageScrollBox: "bg-transparent",
    formButtonPrimary:
      "bg-cyan-600/10 text-cyan-700 border border-cyan-600/20 hover:bg-cyan-600/15 shadow-none",
    formFieldInput:
      "bg-white border border-slate-200 text-slate-900 placeholder:text-slate-400",
    footerActionLink: "text-cyan-700 hover:text-cyan-800",
    userProfileModePage: "bg-transparent",
    profileSectionPrimaryButton:
      "bg-cyan-600/10 text-cyan-700 border border-cyan-600/20 hover:bg-cyan-600/15 shadow-none",
    profileSectionSecondaryButton:
      "bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100 shadow-none",
    badge: "border border-slate-200 bg-slate-50 text-slate-700",
  },
} as const;

