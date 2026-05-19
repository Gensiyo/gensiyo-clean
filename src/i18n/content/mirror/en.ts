import type { MirrorQuestionContentMap } from "@/lib/mirror/mirrorQuestionI18n";

export const mirrorEn: MirrorQuestionContentMap = {
  q_urgency_01: {
    prompt: "I feel strong pressure to decide quickly.",
    hint: "High scores may indicate urgency compressing reflection time.",
  },
  q_urgency_02: {
    prompt: "Delaying this decision feels dangerous.",
  },
  q_urgency_03: {
    prompt: "I worry that waiting will close the opportunity.",
  },

  q_narrative_01: {
    prompt: "A larger story or mission makes this decision feel necessary.",
  },
  q_narrative_02: {
    prompt: "The meaning attached to this decision is stronger than the evidence.",
  },
  q_narrative_03: {
    prompt: "I may be influenced by how this decision sounds rather than how it works.",
  },

  q_risk_01: {
    prompt: "I focus strongly on avoiding downside.",
  },
  q_control_01: {
    prompt: "I need to feel that I am in control before moving forward.",
  },
  q_identity_01: {
    prompt: "This decision feels tied to who I am.",
  },
  q_external_01: {
    prompt: "How others view this decision matters a lot to me.",
  },
};

