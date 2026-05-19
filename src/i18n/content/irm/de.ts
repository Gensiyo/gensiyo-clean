import type { IRM09TemplateContentMap } from "@/lib/gen-invest/irm09TemplateI18n";

export const irmDe: IRM09TemplateContentMap = {
  "career-decision": {
    title: "Karriereentscheidung",
    summary:
      "Bewerte, wie ein Karriereschritt zukünftige Freiheit, Bindung und Fragilität beeinflusst.",
    primaryVariables: {
      timeHorizon: {
        label: "Zeithorizont",
        hint: "Wie lange diese Wahl deinen Weg prägen könnte.",
      },
      reversibility: {
        label: "Umkehrbarkeit",
        hint: "Wie leicht du später zurück oder heraus kannst.",
      },
      dependency: {
        label: "Abhängigkeit",
        hint: "Wie stark zukünftige Optionen von dieser Wahl abhängen.",
      },
      skillTransferability: {
        label: "Übertragbarkeit von Fähigkeiten",
        hint: "Wie portabel die entstehende Fähigkeit sein wird.",
      },
      resourceCommitment: {
        label: "Ressourcenbindung",
        hint: "Wie viel Zeit, Geld oder Energie gebunden wird.",
      },
      identityCommitment: {
        label: "Identitätsbindung",
        hint: "Wie stark diese Wahl dein Selbstbild bindet.",
      },
      environmentalUncertainty: {
        label: "Umweltunsicherheit",
        hint: "Wie instabil das Umfeld ist.",
      },
    },
  },
};

