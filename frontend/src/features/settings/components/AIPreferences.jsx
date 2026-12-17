
import { Bot } from "lucide-react";

const AIPreferences = ({ preferences, onChange }) => {
  return (
    <section className="settings-panel">
      <div className="settings-panel-header">
        <div>
          <h2>AI Preferences</h2>
          <p>Customize how your AI assistant responds.</p>
        </div>
        <Bot size={22} />
      </div>

      <div className="form-group">
        <label>Response Style</label>
        <select
          value={preferences.responseStyle}
          onChange={(e) =>
            onChange("aiPreferences", "responseStyle", e.target.value)
          }
        >
          <option value="concise">Concise</option>
          <option value="balanced">Balanced</option>
          <option value="detailed">Detailed</option>
        </select>
      </div>

      <div className="form-group">
        <label>Interview Difficulty</label>
        <select
          value={preferences.difficultyLevel}
          onChange={(e) =>
            onChange("aiPreferences", "difficultyLevel", e.target.value)
          }
        >
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
          <option value="expert">Expert</option>
        </select>
      </div>

      <div className="settings-option">
        <div>
          <h3>Include Code Examples</h3>
          <p>Ask AI to provide practical code examples.</p>
        </div>
        <input
          type="checkbox"
          checked={preferences.includeCodeExamples}
          onChange={(e) =>
            onChange(
              "aiPreferences",
              "includeCodeExamples",
              e.target.checked
            )
          }
        />
      </div>

      <div className="settings-option">
        <div>
          <h3>Include Explanations</h3>
          <p>Include step-by-step explanations in responses.</p>
        </div>
        <input
          type="checkbox"
          checked={preferences.includeExplanations}
          onChange={(e) =>
            onChange(
              "aiPreferences",
              "includeExplanations",
              e.target.checked
            )
          }
        />
      </div>
    </section>
  );
};

export default AIPreferences;
