
import { Palette } from "lucide-react";

const AppearanceSettings = ({ appearance, onChange }) => {
  return (
    <section className="settings-panel">
      <div className="settings-panel-header">
        <div>
          <h2>Appearance</h2>
          <p>Customize your application experience.</p>
        </div>
        <Palette size={22} />
      </div>

      <div className="settings-option">
        <div>
          <h3>Theme preference</h3>
          <p>Choose your preferred appearance.</p>
        </div>

        <select
          value={appearance.theme}
          onChange={(e) =>
            onChange("appearance", "theme", e.target.value)
          }
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
          <option value="system">System default</option>
        </select>
      </div>

      <div className="settings-option">
        <div>
          <h3>Compact mode</h3>
          <p>Use a more compact layout.</p>
        </div>

        <input
          type="checkbox"
          checked={appearance.compactMode}
          onChange={(e) =>
            onChange("appearance", "compactMode", e.target.checked)
          }
        />
      </div>

      <p className="settings-note">
        These preferences are currently stored in React state.
        Applying a global theme will be handled during integration.
      </p>
    </section>
  );
};

export default AppearanceSettings;
