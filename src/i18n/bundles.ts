import type { AppDictionary } from "./types";

export type SaveResetBundle = {
  save: string;
  reset: string;
  saving: string;
};

export type SubmitResetBundle = {
  submit: string;
  reset: string;
  saving: string;
  failed: string;
};

export function getAccountPreferencesBundle(dictionary: AppDictionary) {
  return {
    save: dictionary.common.save,
    reset: dictionary.common.reset,
    saving: dictionary.common.saving,
    success: dictionary.common.preferencesSaved,
    failed: dictionary.common.failedToSavePreferences,
    note: dictionary.account.notePreferences,
    languageField: dictionary.account.languageField,
    themeField: dictionary.account.themeField,
    memoryField: dictionary.account.memoryField,
    themeDark: dictionary.account.themeDark,
    themeLight: dictionary.account.themeLight,
    themeSystem: dictionary.account.themeSystem,
    memoryEnabledLater: dictionary.account.memoryEnabledLater,
    memoryOn: dictionary.account.memoryOn,
    memoryOff: dictionary.account.memoryOff,
  };
}

