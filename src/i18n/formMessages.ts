import type { AppDictionary } from "./types";

export function getFormMessages(dictionary: AppDictionary) {
  return {
    saving: dictionary.common.saving,
    updating: dictionary.common.updating,
    loading: dictionary.common.loading,
    preferencesSaved: dictionary.common.preferencesSaved,
    workspaceSaved: dictionary.common.workspaceSaved,
    failedToSavePreferences: dictionary.common.failedToSavePreferences,
    failedToSaveWorkspace: dictionary.common.failedToSaveWorkspace,
    failedToUpdateLanguage: dictionary.common.failedToUpdateLanguage,
    failedToUpdateTheme: dictionary.common.failedToUpdateTheme,
    failedToSubmitIRM: dictionary.common.failedToSubmitIRM,
    failedToSubmitMirror: dictionary.common.failedToSubmitMirror,
    failedToSubmitSandbox: dictionary.common.failedToSubmitSandbox,
    authenticationRequired: dictionary.common.authenticationRequired,
    noScenarioComparisonYet: dictionary.common.noScenarioComparisonYet,
  };
}

