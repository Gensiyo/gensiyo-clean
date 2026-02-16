const EN: IRM01Dict = {
  title: "IRM-01 · Decision Condition Check",
  subtitle: "Status only. No scoring shown.",
  statusOnly: "Check conditions, not people.",

  stepLabel: "Step {cur} / {total}",
  answeredLabel: "{n} answered",

  yes: "Yes",
  no: "No",
  pause: "Pause",
  back: "Back",
  exit: "Exit",

  resultTitle: "Decision State",
  resultSubtitle: "This reflects conditions, not judgment.",

  riskFlagGreen: "Conditions appear stable.",
  riskFlagAmber: "Proceed slowly.",
  riskFlagRed: "Delay strongly recommended.",

  nextGreen: "You may continue.",
  nextAmber: "Consider slowing decisions.",
  nextRed: "Return later when pressure reduces.",

  boundaryNote:
    "This mirror slows decisions. It should not be used to pressure agreement.",

  openMapHint: "Open Cognitive Map →",
  backToMirror: "Back to Mirror",
  irreversibleHarmLink: "What is irreversible harm?",

  questions: [
    {
      id: "pressure",
      text: "Is there pressure to decide quickly?",
    },
    {
      id: "fear",
      text: "Is fear or urgency influencing your thinking?",
    },
    {
      id: "attention",
      text: "Is your attention strongly pulled by external signals?",
    },
    {
      id: "certainty",
      text: "Do you feel unusually certain right now?",
    },
    {
      id: "responsibility",
      text: "Could consequences affect others irreversibly?",
    },
  ],
};

