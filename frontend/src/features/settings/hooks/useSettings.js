
import { useEffect, useState } from "react";

const defaultSettings = {
  profile: {
    name: "",
    email: "",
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
    responseStyle: "detailed",
    difficultyLevel: "intermediate",
    includeCodeExamples: true,
    includeExplanations: true,
  },
};

const useSettings = (authUser) => {
  const [settings, setSettings] = useState(() => ({
    ...defaultSettings,
    profile: {
      ...defaultSettings.profile,
      name: authUser?.name || "",
      email: authUser?.email || "",
    },
  }));

  const [savedSettings, setSavedSettings] = useState(settings);

  useEffect(() => {
    setSettings((previous) => ({
      ...previous,
      profile: {
        ...previous.profile,
        name: authUser?.name || previous.profile.name,
        email: authUser?.email || previous.profile.email,
      },
    }));
  }, [authUser]);

  const updateSettings = (section, field, value) => {
    setSettings((previous) => ({
      ...previous,
      [section]: {
        ...previous[section],
        [field]: value,
      },
    }));
  };

  const updateMultipleSettings = (section, values) => {
    setSettings((previous) => ({
      ...previous,
      [section]: {
        ...previous[section],
        ...values,
      },
    }));
  };

  const saveSettings = () => {
    setSavedSettings(settings);
  };

  const resetSettings = () => {
    setSettings(savedSettings);
  };

  const hasChanges =
    JSON.stringify(settings) !== JSON.stringify(savedSettings);

  return {
    settings,
    updateSettings,
    updateMultipleSettings,
    saveSettings,
    resetSettings,
    hasChanges,
  };
};

export default useSettings;
