import { useState } from "react";

const createDefaultSettings = (authUser) => ({
  profile: {
    name: authUser?.name || "",
    email: authUser?.email || "",
    phone: "",
    location: "",
    designation: "",
  },
  appearance: {
    theme: "light",
    compactMode: false,
  },
  notifications: {
    emailNotifications: true,
    interviewReminders: true,
    applicationUpdates: true,
    weeklyReport: false,
  },
  aiPreferences: {
    responseStyle: "balanced",
    difficultyLevel: "intermediate",
    includeCodeExamples: true,
    includeExplanations: true,
  },
});

const useSettings = (authUser) => {
  const [settings, setSettings] = useState(() =>
    createDefaultSettings(authUser)
  );
  const [savedSettings, setSavedSettings] = useState(() =>
    createDefaultSettings(authUser)
  );

  const updateSettings = (section, key, value) => {
    setSettings((previous) => ({
      ...previous,
      [section]: {
        ...previous[section],
        [key]: value,
      },
    }));
  };

  const saveSettings = () => {
    setSavedSettings(settings);
  };

  const resetSettings = () => {
    setSettings(savedSettings);
  };

  const hasChanges = JSON.stringify(settings) !== JSON.stringify(savedSettings);

  return {
    settings,
    updateSettings,
    saveSettings,
    resetSettings,
    hasChanges,
  };
};

export default useSettings;
