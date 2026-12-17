
import { useState } from "react";
import { ShieldCheck, KeyRound } from "lucide-react";

const AccountSettings = () => {
  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setPasswords((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (passwords.newPassword.length < 8) {
      setMessage("New password must contain at least 8 characters.");
      return;
    }

    if (passwords.newPassword !== passwords.confirmPassword) {
      setMessage("New password and confirmation do not match.");
      return;
    }

    setMessage(
      "Password validation passed. Backend password update is not connected yet."
    );

    setPasswords({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  return (
    <section className="settings-panel">
      <div className="settings-panel-header">
        <div>
          <h2>Account Settings</h2>
          <p>Manage your account credentials.</p>
        </div>
        <ShieldCheck size={22} />
      </div>

      <form onSubmit={handleSubmit}>
        <div className="settings-form-grid">
          {[
            { name: "currentPassword", label: "Current Password" },
            { name: "newPassword", label: "New Password" },
            { name: "confirmPassword", label: "Confirm New Password" },
          ].map((field) => (
            <div className="form-group full-width" key={field.name}>
              <label>{field.label}</label>
              <input
                type="password"
                name={field.name}
                value={passwords[field.name]}
                onChange={handleChange}
                minLength={field.name === "currentPassword" ? undefined : 8}
                required
              />
            </div>
          ))}
        </div>

        {message && <p className="settings-message">{message}</p>}

        <button type="submit" className="primary-button">
          <KeyRound size={16} />
          Validate Password Change
        </button>
      </form>

      <p className="settings-note">
        Password changes are not sent to a server yet. Never store
        plaintext passwords in frontend settings or browser storage.
      </p>
    </section>
  );
};

export default AccountSettings;
