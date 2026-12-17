
import { useState } from "react";
import ChatSidebar from "../features/aiAssistant/components/ChatSidebar";
import ChatWindow from "../features/aiAssistant/components/ChatWindow";
import { useAIChat } from "../features/aiAssistant/hooks/useAIChat";

const AIAssistantPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const {
    conversations,
    activeConversation,
    activeConversationId,
    isTyping,
    createConversation,
    selectConversation,
    deleteConversation,
    sendMessage,
  } = useAIChat();

  return (
    <div className="ai-assistant-page">
      <ChatSidebar
        conversations={conversations}
        activeConversationId={activeConversationId}
        onSelect={selectConversation}
        onNew={createConversation}
        onDelete={deleteConversation}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <ChatWindow
        conversation={activeConversation}
        isTyping={isTyping}
        onSend={sendMessage}
        onMenuClick={() => setSidebarOpen(true)}
      />
    </div>
  );
};

export default AIAssistantPage;
