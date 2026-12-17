
import { useEffect, useRef } from "react";
import { Menu, Sparkles } from "lucide-react";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import SuggestedPrompts from "./SuggestedPrompts";
import TypingIndicator from "./TypingIndicator";

const ChatWindow = ({
  conversation,
  isTyping,
  onSend,
  onMenuClick,
}) => {
  const messagesEndRef = useRef(null);
  const messages = conversation?.messages || [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <section className="chat-window">
      <header className="chat-window-header">
        <button className="chat-menu-button" onClick={onMenuClick}>
          <Menu size={20} />
        </button>

        <div>
          <h2>AI Career Assistant</h2>
          <span>
            <Sparkles size={13} /> Your interview preparation partner
          </span>
        </div>
      </header>

      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="chat-welcome">
            <div className="chat-welcome-icon">
              <Sparkles size={30} />
            </div>
            <h2>How can I help you today?</h2>
            <p>
              Ask me about JavaScript, React, Node.js, system design,
              interviews or career growth.
            </p>
            <SuggestedPrompts onSelect={onSend} />
          </div>
        ) : (
          messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))
        )}

        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-composer">
        <ChatInput onSend={onSend} disabled={isTyping} />
        <p>AI-generated responses may need verification.</p>
      </div>
    </section>
  );
};

export default ChatWindow;
