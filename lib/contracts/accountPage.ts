export interface AccountPageContract {
  header: {
    title: string;
    subtitle: string;
  };
  profile: {
    userId: string;
    name?: string | null;
    email?: string | null;
    provider: string;
  };
  auth: {
    isAuthenticated: boolean;
    provider: string;
    statusLabel: string;
  };
  preferences: {
    language: string;
    theme: string;
    memory: string;
  };
  workspace: {
    defaultEntry: string;
    preferredDecisionTool: string;
    preferredTrainingMode: string;
  };
  integrations: Array<{
    id: string;
    title: string;
    status: string;
    description: string;
  }>;
}

