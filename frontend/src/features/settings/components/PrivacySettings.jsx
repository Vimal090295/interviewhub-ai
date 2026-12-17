
import { Lock, ShieldCheck, Database, UserCheck } from "lucide-react";

const PrivacySettings = () => {
  const items = [
    {
      icon: ShieldCheck,
      title: "Authentication",
      description: "Your account uses authenticated access.",
      status: "Enabled in application",
    },
    {
      icon: Lock,
      title: "Password Security",
      description: "Passwords should be securely hashed by the backend.",
      status: "Backend responsibility",
    },
    {
      icon: Database,
      title: "Personal Data",
      description: "Resume and career information should be accessible only to you.",
      status: "Authorization required",
    },
    {
      icon: UserCheck,
      title: "Account Management",
      description: "Account deletion and data export require backend workflows.",
      status: "Coming during integration",
    },
  ];

  return (
    <section className="settings-panel">
      <div className="settings-panel-header">
        <div>
          <h2>Privacy & Security</h2>
          <p>Understand how account security and personal data are handled.</p>
        </div>
        <Lock size={22} />
      </div>

      {items.map((item) => {
        const Icon = item.icon;

        return (
          <div className="security-item" key={item.title}>
            <div className="security-icon">
              <Icon size={20} />
            </div>

            <div className="security-content">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span>{item.status}</span>
            </div>
          </div>
        );
      })}

      <p className="settings-note">
        These are informational security indicators, not a live
        security audit or confirmation that every control is implemented.
      </p>
    </section>
  );
};

export default PrivacySettings;
