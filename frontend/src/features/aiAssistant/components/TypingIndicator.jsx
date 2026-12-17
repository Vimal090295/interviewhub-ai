
import { Bot } from "lucide-react";

const TypingIndicator = () => (
  <div className="chat-message assistant">
    <div className="chat-avatar">
      <Bot size={18} />
    </div>
    <div className="typing-indicator">
      <span />
      <span />
      <span />
    </div>
  </div>
);

export default TypingIndicator;
