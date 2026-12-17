
export const initialConversations = [
  {
    id: "chat-1",
    title: "React interview preparation",
    updatedAt: new Date().toISOString(),
    messages: [
      {
        id: "msg-1",
        role: "assistant",
        content:
          "Hello! I'm your InterviewHub AI assistant. I can help you prepare for interviews, understand technical concepts, and improve your career strategy.",
      },
      {
        id: "msg-2",
        role: "user",
        content: "Explain React reconciliation.",
      },
      {
        id: "msg-3",
        role: "assistant",
        content:
          "React reconciliation is the process React uses to compare the previous and new element trees and determine the minimum changes needed to update the DOM.\n\nKey concepts:\n\n1. React compares element types and keys.\n2. It reuses components where possible.\n3. It updates only the necessary DOM nodes.\n4. Keys help React identify list elements across renders.",
      },
    ],
  },
  {
    id: "chat-2",
    title: "JavaScript fundamentals",
    updatedAt: new Date().toISOString(),
    messages: [],
  },
];

export const suggestedPrompts = [
  "Explain JavaScript closures with real-world examples",
  "Prepare 10 advanced React interview questions",
  "Explain Node.js event loop in detail",
  "Conduct a mock full-stack developer interview",
  "Review my system design approach",
  "Create a 7-day interview preparation plan",
];
