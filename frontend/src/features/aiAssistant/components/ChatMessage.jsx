
import { Bot, User } from "lucide-react";

const ChatMessage = ({ message }) => {
  const isAssistant = message.role === "assistant";

  return (
    <div className={`chat-message ${isAssistant ? "assistant" : "user"}`}>
      <div className="chat-avatar">
        {isAssistant ? <Bot size={18} /> : <User size={18} />}
      </div>

      <div className="chat-message-content">
        <div className="chat-message-role">
          {isAssistant ? "InterviewHub AI" : "You"}
        </div>
        <p>{message.content}</p>
      </div>
    </div>
  );
};

export default ChatMessage;
