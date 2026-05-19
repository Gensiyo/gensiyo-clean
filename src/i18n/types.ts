export type AppLocale = "en" | "de" | "zh";

export interface AppDictionary {
  common: {
    appName: string;
    login: string;
    getStarted: string;
    app: string;
    account: string;
    home: string;
    mirror: string;
    genInvest: string;
    sandbox: string;
    cockpit: string;
    method: string;
    pricing: string;
    organizations: string;
    language: string;
    theme: string;
    save: string;
    reset: string;
    noData: string;
    noRecentActivity: string;
    noDecisionHistory: string;
    noMirrorYet: string;
    noSandboxYet: string;
    noSignalsYet: string;
    openCockpit: string;
    continueLatest: string;
    freedom: string;
    lockIn: string;
    fragility: string;
    cognitiveCapital: string;
    capability: string;
    risk: string;
    growth: string;
    decision: string;
    profile: string;
    authentication: string;
    session: string;
    integrations: string;
    provider: string;
    active: string;
    inactive: string;
    latestDecision: string;
    latestMirror: string;
    latestSandbox: string;
    submit: string;
    result: string;
    score: string;

    saving: string;
    updating: string;
    loading: string;
    success: string;
    error: string;
    preferencesSaved: string;
    workspaceSaved: string;
    failedToSavePreferences: string;
    failedToSaveWorkspace: string;
    failedToUpdateLanguage: string;
    failedToUpdateTheme: string;
    failedToSubmitIRM: string;
    failedToSubmitMirror: string;
    failedToSubmitSandbox: string;
    authenticationRequired: string;
    noScenarioComparisonYet: string;
  };

  seo: {
    siteTitle: string;
    siteDescription: string;
    homeTitle: string;
    homeDescription: string;
    methodTitle: string;
    methodDescription: string;
    pricingTitle: string;
    pricingDescription: string;
    accountTitle: string;
    accountDescription: string;
    appHubTitle: string;
    appHubDescription: string;
    cockpitTitle: string;
    cockpitDescription: string;
    irmTitle: string;
    irmDescription: string;
    mirrorTitle: string;
    mirrorDescription: string;
    sandboxTitle: string;
    sandboxDescription: string;
  };

  home: {
    heroTitle: string;
    heroSubtitle: string;
  };

  method: {
    title: string;
    subtitle: string;
    cognitivePrinciples: string;
    thinkingTools: string;
    applicationFlow: string;
    cognitivePrinciplesDescription: string;
    thinkingToolsDescription: string;
    applicationFlowDescription: string;
  };

  pricing: {
    title: string;
    subtitle: string;
    plans: string;
    comparison: string;
    faq: string;
    plansDescription: string;
    comparisonDescription: string;
    faqDescription: string;
  };

  appHub: {
    title: string;
    subtitle: string;
    latestDecision: string;
    latestMirror: string;
    latestSandbox: string;
    latestSignals: string;
    recentActivity: string;
    quickActions: string;
    continueWork: string;
    noLatestDecision: string;
    noLatestMirror: string;
    noLatestSandbox: string;
    latestDecisionDescription: string;
    latestMirrorDescription: string;
    latestSandboxDescription: string;
    latestSignalsDescription: string;
    recentActivityDescription: string;
    quickActionsDescription: string;
    continueWorkDescription: string;
  };

  cockpit: {
    title: string;
    subtitle: string;
    capability: string;
    currentDecision: string;
    latestGrowth: string;
    latestMirror: string;
    signals: string;
    recentActivity: string;
    decisionHistory: string;
    noGrowthYet: string;
    noMirrorYet: string;
    noRecentActivity: string;
    noDecisionHistory: string;
    capabilityDescription: string;
    currentDecisionDescription: string;
    latestGrowthDescription: string;
    latestMirrorDescription: string;
    signalsDescription: string;
    recentActivityDescription: string;
    decisionHistoryDescription: string;
  };

  irm: {
    title: string;
    subtitle: string;
    currentPath: string;
    alternativePath: string;
    futureFreedom: string;
    lockInRisk: string;
    fragility: string;
    combinedInsight: string;
    scenarioComparison: string;
    noTemplate: string;
    decisionDescription: string;
    resultDescription: string;
    combinedInsightDescription: string;
    scenarioComparisonDescription: string;
  };

  mirrorModule: {
    title: string;
    subtitle: string;
    drivers: string;
    topDrivers: string;
    signals: string;
    noResult: string;
    urgencyBias: string;
    narrativeInfluence: string;
    riskSensitivity: string;
    controlOrientation: string;
    identityCommitment: string;
    externalValidation: string;
    formDescription: string;
    topDriversDescription: string;
    signalsDescription: string;
  };

  sandboxModule: {
    title: string;
    subtitle: string;
    challenge: string;
    result: string;
    nextChallenges: string;
    capabilityShift: string;
    noChallenge: string;
    context: string;
    problemFraming: string;
    systemAnalysis: string;
    conceptDesign: string;
    reflection: string;
    challengeDescription: string;
    resultDescription: string;
    nextChallengesDescription: string;
  };
}

account: {
  title: string;
  subtitle: string;
  preferences: string;
  workspaceDefaults: string;
  profileDescription: string;
  authenticationDescription: string;
  sessionDescription: string;
  integrationsDescription: string;
  manageAccountDescription: string;

  languageField: string;
  themeField: string;
  memoryField: string;
  defaultEntryField: string;
  preferredDecisionToolField: string;
  preferredTrainingModeField: string;

  memoryEnabledLater: string;
  memoryOn: string;
  memoryOff: string;

  themeDark: string;
  themeLight: string;
  themeSystem: string;

  decisionToolIRM09: string;
  decisionToolScenarioComparison: string;
  decisionToolMirrorIRM: string;

  trainingModeCognitiveGym: string;
  trainingModeStrategyLab: string;
  trainingModeFutureLab: string;

  notePreferences: string;
  noteWorkspace: string;
}
