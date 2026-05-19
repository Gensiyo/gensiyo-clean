import type { AppDictionary } from "../types";

export const en = {
  common: {
    appName: "GENSIYO",
    login: "Login",
    getStarted: "Your Decision Analysis",
    app: "App",
    account: "Account",
    home: "Home",
    mirror: "Mirror",
    genInvest: "Gen-Invest",
    sandbox: "Sandbox",
    cockpit: "Cockpit",
    method: "Method",
    pricing: "Pricing",
    organizations: "Organizations",
    language: "Language",
    theme: "Theme",
    save: "Save",
    reset: "Reset",
    noData: "No data yet.",
    noRecentActivity: "No recent activity yet.",
    noDecisionHistory: "No decision history yet.",
    noMirrorYet: "No recent Mirror assessment yet.",
    noSandboxYet: "No recent Sandbox activity yet.",
    noSignalsYet: "No recent signals yet.",
    openCockpit: "Open Cockpit",
    continueLatest: "Continue latest",
    freedom: "Freedom",
    lockIn: "Lock-in",
    fragility: "Fragility",
    cognitiveCapital: "Cognitive Capital",
    capability: "Capability",
    risk: "Risk",
    growth: "Growth",
    decision: "Decision",
    profile: "Profile",
    authentication: "Authentication",
    session: "Session",
    integrations: "Integrations",
    provider: "Provider",
    active: "Active",
    inactive: "Inactive",
    latestDecision: "Latest Decision",
    latestMirror: "Latest Mirror",
    latestSandbox: "Latest Sandbox",
    submit: "Submit",
    result: "Result",
    score: "Score",
    saving: "Saving...",
    updating: "Updating...",
    loading: "Loading...",
    success: "Success",
    error: "Error",
    preferencesSaved: "Preferences saved.",
    workspaceSaved: "Workspace defaults saved.",
    failedToSavePreferences: "Failed to save preferences.",
    failedToSaveWorkspace: "Failed to save workspace defaults.",
    failedToUpdateLanguage: "Failed to update language.",
    failedToUpdateTheme: "Failed to update theme.",
    failedToSubmitIRM: "Failed to submit IRM-09.",
    failedToSubmitMirror: "Failed to submit Mirror assessment.",
    failedToSubmitSandbox: "Failed to submit challenge.",
    authenticationRequired: "Authentication required.",
    noScenarioComparisonYet: "No scenario comparison yet.",
  },
  seo: {
    siteTitle: "GENSIYO",
    siteDescription:
      "Cognitive infrastructure for decisions, reflection, training, and trajectory.",
    homeTitle: "GENSIYO — Cognitive infrastructure for complex decisions",
    homeDescription:
      "Understand how decisions reshape future options, what drives them, and how to improve the capability behind them.",
    methodTitle: "Method — GENSIYO",
    methodDescription:
      "A method for seeing structure before commitment across decisions, reflection, and capability development.",
    pricingTitle: "Pricing — GENSIYO",
    pricingDescription:
      "Start with one decision and grow into a full cognitive system.",
    accountTitle: "Account — GENSIYO",
    accountDescription:
      "Manage identity, preferences, workspace defaults, and integrations.",
    appHubTitle: "Your Personal Hub — GENSIYO",
    appHubDescription:
      "Continue decisions, reflection, training, and trajectory from one place.",
    cockpitTitle: "Cockpit — GENSIYO",
    cockpitDescription:
      "Track capability, decisions, signals, and trajectory in one place.",
    irmTitle: "IRM-09 — GENSIYO",
    irmDescription:
      "Map a real decision into strategic space before commitment.",
    mirrorTitle: "Mirror — GENSIYO",
    mirrorDescription:
      "See the internal drivers that may be shaping your decisions.",
    sandboxTitle: "Sandbox — GENSIYO",
    sandboxDescription:
      "Train the capability behind better decisions.",
  },
  home: {
    heroTitle: "See the structure of decisions in a complex world.",
    heroSubtitle:
      "GENSIYO helps you understand how decisions reshape future options, what drives them, and how to improve the capability behind them.",
  },
  account: {
    title: "Account",
    subtitle:
      "Manage identity, preferences, workspace defaults, and future integrations.",
    preferences: "Preferences",
    workspaceDefaults: "Workspace Defaults",
    profileDescription:
      "Current user identity and database-backed account placeholder.",
    authenticationDescription: "Provider and session state.",
    sessionDescription: "Manage the current authenticated session.",
    integrationsDescription: "Future provider and platform connections.",
    manageAccountDescription:
      "Profile, security, and authentication are managed through Clerk. Workspace settings are added as a custom section.",
    languageField: "Language",
    themeField: "Theme",
    memoryField: "Memory",
    defaultEntryField: "Default Entry",
    preferredDecisionToolField: "Preferred Decision Tool",
    preferredTrainingModeField: "Preferred Training Mode",
    memoryEnabledLater: "Enabled later",
    memoryOn: "On",
    memoryOff: "Off",
    themeDark: "Dark",
    themeLight: "Light",
    themeSystem: "System",
    decisionToolIRM09: "IRM-09",
    decisionToolScenarioComparison: "Scenario Comparison",
    decisionToolMirrorIRM: "Mirror + IRM",
    trainingModeCognitiveGym: "Cognitive Gym",
    trainingModeStrategyLab: "Strategy Lab",
    trainingModeFutureLab: "Future Lab",
    notePreferences:
      "The selected language is reflected in the header switcher, and the selected theme now affects the global shell.",
    noteWorkspace:
      "Workspace defaults shape where you land after login and which tools are emphasized first.",
  },
  method: {
    title: "Method",
    subtitle: "A method for seeing structure before commitment.",
    cognitivePrinciples: "Cognitive Principles",
    thinkingTools: "Thinking Tools",
    applicationFlow: "Application Flow",
    cognitivePrinciplesDescription:
      "The foundational logic behind decision structure, option space, and cognitive capital.",
    thinkingToolsDescription:
      "A set of repeatable methods for framing, analyzing, and improving decisions.",
    applicationFlowDescription:
      "How Mirror, IRM, Sandbox, and Cockpit work together as one system.",
  },
  pricing: {
    title: "Pricing",
    subtitle: "Start with one decision. Grow into a full cognitive system.",
    plans: "Plans",
    comparison: "What changes across plans",
    faq: "FAQ",
    plansDescription:
      "Choose the level of decision support and training that fits your current stage.",
    comparisonDescription:
      "Compare access to IRM-09, Mirror, Sandbox, and organizational tools.",
    faqDescription:
      "A few direct answers about usage, plans, and team access.",
  },
  appHub: {
    title: "Your Personal Hub",
    subtitle:
      "Continue decisions, reflection, training, and trajectory from one place.",
    latestDecision: "Latest Decision",
    latestMirror: "Latest Mirror",
    latestSandbox: "Latest Sandbox",
    latestSignals: "Latest Signals",
    recentActivity: "Recent Activity",
    quickActions: "Quick Actions",
    continueWork: "Continue Your Work",
    noLatestDecision: "No recent decision yet.",
    noLatestMirror: "No recent Mirror assessment yet.",
    noLatestSandbox: "No recent Sandbox activity yet.",
    latestDecisionDescription: "Your most recent real decision analysis.",
    latestMirrorDescription: "Your most recent decision driver profile.",
    latestSandboxDescription: "Your most recent training activity.",
    latestSignalsDescription:
      "A quick view of your most recent risks, growth, and decision alerts.",
    recentActivityDescription:
      "A mini feed of your latest movement across the system.",
    quickActionsDescription: "Open the most important modules directly.",
    continueWorkDescription:
      "Resume the latest thread across decisions, reflection, and training.",
  },
  cockpit: {
    title: "GENSIYO Cockpit",
    subtitle: "Track capability, decisions, and trajectory in one place.",
    capability: "Capability",
    currentDecision: "Current Decision",
    latestGrowth: "Latest Growth",
    latestMirror: "Latest Mirror",
    signals: "Signals",
    recentActivity: "Recent Activity",
    decisionHistory: "Decision History",
    noGrowthYet: "No growth signal available yet.",
    noMirrorYet: "No recent Mirror assessment yet.",
    noRecentActivity: "No recent activity yet.",
    noDecisionHistory: "No decision history yet.",
    capabilityDescription:
      "Your current capability vector and cognitive capital score.",
    currentDecisionDescription:
      "Latest decision structure in strategic space.",
    latestGrowthDescription: "The most recent capability movement.",
    latestMirrorDescription:
      "The most recent driver pattern affecting decisions.",
    signalsDescription:
      "Risk signals, growth signals, and recommended actions.",
    recentActivityDescription:
      "Your latest movement across decisions, reflection, and training.",
    decisionHistoryDescription:
      "Track how your decisions are shaping long-term trajectory.",
  },
  irm: {
    title: "IRM-09",
    subtitle: "Map a real decision into strategic space before commitment.",
    currentPath: "Current Path",
    alternativePath: "Alternative Path",
    futureFreedom: "Future Freedom",
    lockInRisk: "Lock-in Risk",
    fragility: "Fragility",
    combinedInsight: "Combined Insight",
    scenarioComparison: "Scenario Comparison",
    noTemplate: "No template found.",
    decisionDescription:
      "Adjust the variables and map the structural shape of this choice.",
    resultDescription: "A structured reading of the current decision.",
    combinedInsightDescription:
      "Cross-reading decision structure, drivers, and capability.",
    scenarioComparisonDescription:
      "Compare the current path and an alternative path.",
  },
  mirrorModule: {
    title: "Mirror",
    subtitle: "See the drivers that may be shaping your decisions.",
    drivers: "Drivers",
    topDrivers: "Top Drivers",
    signals: "Signals",
    noResult: "No Mirror result yet.",
    urgencyBias: "Urgency Bias",
    narrativeInfluence: "Narrative Influence",
    riskSensitivity: "Risk Sensitivity",
    controlOrientation: "Control Orientation",
    identityCommitment: "Identity Commitment",
    externalValidation: "External Validation",
    formDescription:
      "Answer a short set of questions to reveal current decision drivers.",
    topDriversDescription:
      "The dominant internal patterns that may be shaping judgment.",
    signalsDescription:
      "Signals derived from the current driver profile.",
  },
  sandboxModule: {
    title: "Sandbox",
    subtitle: "Train the capability behind better decisions.",
    challenge: "Challenge",
    result: "Result",
    nextChallenges: "Next Challenges",
    capabilityShift

