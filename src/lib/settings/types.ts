export interface UserPreferences {
  language: string;
  theme: string;
  memory: string;
}

export interface UserWorkspaceDefaults {
  defaultEntry: string;
  preferredDecisionTool: string;
  preferredTrainingMode: string;
}

export interface UserSettingsData {
  preferences: UserPreferences;
  workspace: UserWorkspaceDefaults;
}

