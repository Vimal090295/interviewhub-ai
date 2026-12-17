
import { User } from "lucide-react";

const ProfileSettings = ({ profile, onChange }) => {
  const fields = [
    { name: "name", label: "Full Name", placeholder: "Enter your name" },
    { name: "email", label: "Email Address", type: "email", placeholder: "Enter email" },
    { name: "phone", label: "Phone Number", placeholder: "Enter phone number" },
    { name: "location", label: "Location", placeholder: "Enter location" },
    { name: "designation", label: "Current Designation", placeholder: "e.g. Full Stack Developer" },
  ];

  return (
    <section className="settings-panel">
      <div className="settings-panel-header">
        <div>
          <h2>Profile Information</h2>
          <p>Manage your personal and professional information.</p>
        </div>
        <User size={22} />
      </div>

      <div className="settings-form-grid">
        {fields.map((field) => (
          <div className="form-group" key={field.name}>
            <label>{field.label}</label>
            <input
              type={field.type || "text"}
              value={profile[field.name]}
              placeholder={field.placeholder}
              onChange={(e) =>
                onChange("profile", field.name, e.target.value)
              }
            />
          </div>
        ))}
      </div>

      <p className="settings-note">
        Changes are local until connected to the profile update API.
        Email changes will eventually require verification.
      </p>
    </section>
  );
};

export default ProfileSettings;
