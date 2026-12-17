
import { useState } from "react";
import { useSelector } from "react-redux";
import {
  UserRound,
  Shield,
  Palette,
  Bell,
  Bot,
  Lock,
  Save,
  RotateCcw,
} from "lucide-react";

import useSettings from "../features/settings/hooks/useSettings";

import ProfileSettings from "../features/settings/components/ProfileSettings";
import AccountSettings from "../features/settings/components/AccountSettings";
import AppearanceSettings from "../features/settings/components/AppearanceSettings";
import NotificationSettings from "../features/settings/components/NotificationSettings";
import AIPreferences from "../features/settings/components/AIPreferences";
import PrivacySettings from "../features/settings/components/PrivacySettings";

const sections = [
  { id: "profile", label: "Profile", icon: UserRound },
  { id: "account", label: "Account", icon: Shield },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "ai", label: "AI Preferences", icon: Bot },
  { id: "privacy", label: "Privacy & Security", icon: Lock },
];

const SettingsPage = () => {
  const authUser = useSelector((state) => state.auth.user);

  const {
    settings,
    updateSettings,
    saveSettings,
    resetSettings,
    hasChanges,
  } = useSettings(authUser);

  const [activeSection, setActiveSection] = useState("profile");
  const [saveMessage, setSaveMessage] = useState("");

  const handleSave = () => {
    saveSettings();
    setSaveMessage(
      "Preferences saved in the current application session."
    );
  };

  const handleReset = () => {
    resetSettings();
    setSaveMessage("Unsaved changes have been discarded.");
  };

  const renderSection = () => {
    switch (activeSection) {
      case "profile":
        return (
          <ProfileSettings
            profile={settings.profile}
            onChange={updateSettings}
          />
        );

      case "account":
        return <AccountSettings />;

      case "appearance":
        return (
          <AppearanceSettings
            appearance={settings.appearance}
            onChange={updateSettings}
          />
        );

      case "notifications":
        return (
          <NotificationSettings
            notifications={settings.notifications}
            onChange={updateSettings}
          />
        );

      case "ai":
        return (
          <AIPreferences
            preferences={settings.aiPreferences}
            onChange={updateSettings}
          />
        );

      case "privacy":
        return <PrivacySettings />;

      default:
        return null;
    }
  };

  return (
    <div className="settings-page">
      <div className="settings-page-heading">
        <div>
          <h1>Settings</h1>
          <p>Manage your account and application preferences.</p>
        </div>
      </div>

      <div className="settings-layout">
        <aside className="settings-navigation">
          <h3>Preferences</h3>

          {sections.map((section) => {
            const Icon = section.icon;

            return (
              <button
                type="button"
                key={section.id}
                className={`settings-nav-item ${
                  activeSection === section.id ? "active" : ""
                }`}
                onClick={() => {
                  setActiveSection(section.id);
                  setSaveMessage("");
                }}
              >
                <Icon size={18} />
                <span>{section.label}</span>
              </button>
            );
          })}
        </aside>

        <div className="settings-content">
          {renderSection()}

          {["profile", "appearance", "notifications", "ai"].includes(
            activeSection
          ) && (
            <div className="settings-footer">
              <div>
                {saveMessage && (
                  <p className="settings-save-message" role="status">
                    {saveMessage}
                  </p>
                )}
              </div>

              <div className="settings-footer-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={handleReset}
                  disabled={!hasChanges}
                >
                  <RotateCcw size={16} />
                  Reset
                </button>

                <button
                  type="button"
                  className="primary-button"
                  onClick={handleSave}
                  disabled={!hasChanges}
                >
                  <Save size={16} />
                  Save Changes
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
