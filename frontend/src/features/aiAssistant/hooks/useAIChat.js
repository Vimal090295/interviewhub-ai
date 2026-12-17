
import { useState } from "react";
import { initialConversations } from "../data/chatData";

const createId = () => crypto.randomUUID();

const generateMockResponse = (message) => {
  const text = message.toLowerCase();

  if (text.includes("closure")) {
    return "A closure is created when a function retains access to variables from its lexical scope, even after the outer function has finished executing.\n\nCommon use cases:\n1. Data privacy\n2. Function factories\n3. Memoization\n4. Event handlers\n\nExample: A counter function can retain its count variable without exposing it globally.";
  }

  if (text.includes("react")) {
    return "React is a component-based JavaScript library for building user interfaces.\n\nFor interviews, focus on:\n1. Rendering and reconciliation\n2. Hooks and lifecycle behavior\n3. State management\n4. Performance optimization\n5. Virtual DOM and Fiber architecture.";
  }

  if (text.includes("node")) {
    return "Node.js is a JavaScript runtime built on the V8 engine.\n\nImportant interview concepts:\n1. Event loop\n2. Event-driven architecture\n3. Streams and buffers\n4. Non-blocking I/O\n5. Worker threads\n6. Error handling.";
  }

  return "That's a good interview topic. Let's break it down step by step.\n\nFirst, understand the core definition. Then study how it works internally, explore a practical example, and finally consider its real-world use cases and trade-offs.\n\nFor interview preparation, try explaining the concept in your own words and writing a small implementation.";
};

export const useAIChat = () => {
  const [conversations, setConversations] = useState(initialConversations);
  const [activeConversationId, setActiveConversationId] = useState(
    initialConversations[0]?.id
  );
  const [isTyping, setIsTyping] = useState(false);

  const activeConversation = conversations.find(
    (conversation) => conversation.id === activeConversationId
  );

  const createConversation = () => {
    const conversation = {
      id: createId(),
      title: "New conversation",
      updatedAt: new Date().toISOString(),
      messages: [],
    };

    setConversations((previous) => [conversation, ...previous]);
    setActiveConversationId(conversation.id);
  };

  const selectConversation = (id) => {
    setActiveConversationId(id);
  };

  const deleteConversation = (id) => {
    setConversations((previous) =>
      previous.filter((conversation) => conversation.id !== id)
    );

    if (activeConversationId === id) {
      const remaining = conversations.filter(
        (conversation) => conversation.id !== id
      );
      setActiveConversationId(remaining[0]?.id || null);
    }
  };

  const sendMessage = (content) => {
    const trimmedContent = content.trim();

    if (!trimmedContent || isTyping) return;

    let conversationId = activeConversationId;

    if (!conversationId) {
      const newConversation = {
        id: createId(),
        title: trimmedContent.slice(0, 35),
        updatedAt: new Date().toISOString(),
        messages: [],
      };

      conversationId = newConversation.id;
      setConversations((previous) => [newConversation, ...previous]);
      setActiveConversationId(conversationId);
    }

    const userMessage = {
      id: createId(),
      role: "user",
      content: trimmedContent,
    };

    setConversations((previous) =>
      previous.map((conversation) =>
        conversation.id === conversationId
          ? {
              ...conversation,
              title:
                conversation.messages.length === 0
                  ? trimmedContent.slice(0, 35)
                  : conversation.title,
              updatedAt: new Date().toISOString(),
              messages: [...conversation.messages, userMessage],
            }
          : conversation
      )
    );

    setIsTyping(true);

    // Mock response only. Replace with backend API later.
    window.setTimeout(() => {
      const assistantMessage = {
        id: createId(),
        role: "assistant",
        content: generateMockResponse(trimmedContent),
      };

      setConversations((previous) =>
        previous.map((conversation) =>
          conversation.id === conversationId
            ? {
                ...conversation,
                updatedAt: new Date().toISOString(),
                messages: [...conversation.messages, assistantMessage],
              }
            : conversation
        )
      );

      setIsTyping(false);
    }, 1200);
  };

  return {
    conversations,
    activeConversation,
    activeConversationId,
    isTyping,
    createConversation,
    selectConversation,
    deleteConversation,
    sendMessage,
  };
};
