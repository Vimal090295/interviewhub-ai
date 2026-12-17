
import { Bell } from "lucide-react";

const NotificationSettings = ({ notifications, onChange }) => {
  const options = [
    {
      key: "emailNotifications",
      title: "Email Notifications",
      description: "Receive important updates through email.",
    },
    {
      key: "interviewReminders",
      title: "Interview Reminders",
      description: "Get reminders before scheduled interviews.",
    },
    {
      key: "applicationUpdates",
      title: "Application Updates",
      description: "Receive updates about job applications.",
    },
    {
      key: "weeklyReport",
      title: "Weekly Progress Report",
      description: "Receive a weekly career progress summary.",
    },
  ];

  return (
    <section className="settings-panel">
      <div className="settings-panel-header">
        <div>
          <h2>Notification Preferences</h2>
          <p>Choose which notifications you want to receive.</p>
        </div>
        <Bell size={22} />
      </div>

      {options.map((option) => (
        <div className="settings-option" key={option.key}>
          <div>
            <h3>{option.title}</h3>
            <p>{option.description}</p>
          </div>

          <input
            type="checkbox"
            checked={notifications[option.key]}
            onChange={(e) =>
              onChange("notifications", option.key, e.target.checked)
            }
          />
        </div>
      ))}
    </section>
  );
};

export default NotificationSettings;
