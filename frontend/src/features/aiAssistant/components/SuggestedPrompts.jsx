
import { Sparkles } from "lucide-react";
import { suggestedPrompts } from "../data/chatData";

const SuggestedPrompts = ({ onSelect }) => (
  <div className="suggested-prompts">
    <div className="suggested-prompts-heading">
      <Sparkles size={18} />
      <h3>Explore what you can ask</h3>
    </div>

    <div className="suggested-prompts-grid">
      {suggestedPrompts.map((prompt) => (
        <button
          key={prompt}
          className="suggested-prompt"
          onClick={() => onSelect(prompt)}
        >
          {prompt}
        </button>
      ))}
    </div>
  </div>
);

export default SuggestedPrompts;
