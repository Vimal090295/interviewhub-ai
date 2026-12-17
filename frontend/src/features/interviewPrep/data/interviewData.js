export const initialInterviews = [
  {
    id: "INT-001",
    company: "Google",
    role: "Senior Frontend Developer",
    date: "2026-12-20",
    time: "10:00",
    type: "Technical",
    mode: "Online",
    status: "Scheduled",
    notes: "Prepare React, JavaScript and system design.",
  },
  {
    id: "INT-002",
    company: "Microsoft",
    role: "Full Stack Engineer",
    date: "2026-12-22",
    time: "14:00",
    type: "Managerial",
    mode: "Online",
    status: "Scheduled",
    notes: "Prepare leadership and project discussions.",
  },
  {
    id: "INT-003",
    company: "Amazon",
    role: "React Developer",
    date: "2026-12-25",
    time: "11:30",
    type: "Technical",
    mode: "Onsite",
    status: "Scheduled",
    notes: "Focus on JavaScript and coding questions.",
  },
];

export const initialQuestions = [
  {
    id: "Q-001",
    category: "JavaScript",
    difficulty: "Intermediate",
    topic: "Closures",
    question: "What is a closure in JavaScript? Explain with a real-world example.",
    answer:
      "A closure is created when a function remembers variables from its lexical scope even after the outer function has completed execution. It is useful for data privacy, function factories and maintaining state.",
    status: "Mastered",
  },
  {
    id: "Q-002",
    category: "JavaScript",
    difficulty: "Advanced",
    topic: "Event Loop",
    question: "Explain the JavaScript event loop and the difference between microtasks and macrotasks.",
    answer:
      "The event loop coordinates execution between the call stack and task queues. Promise callbacks run as microtasks, while setTimeout callbacks run as macrotasks. Microtasks are generally processed before the next macrotask.",
    status: "Needs Revision",
  },
  {
    id: "Q-003",
    category: "React",
    difficulty: "Advanced",
    topic: "Rendering",
    question: "Explain React reconciliation and the role of the Virtual DOM.",
    answer:
      "Reconciliation is React's process of comparing the previous and next element trees to determine the necessary updates. React uses this process to update the UI efficiently.",
    status: "Not Started",
  },
  {
    id: "Q-004",
    category: "Node.js",
    difficulty: "Intermediate",
    topic: "Event Loop",
    question: "How does the Node.js event loop handle asynchronous operations?",
    answer:
      "Node.js uses an event loop to coordinate asynchronous callbacks and I/O. Its phases include timers, pending callbacks, poll, check and close callbacks.",
    status: "Not Started",
  },
  {
    id: "Q-005",
    category: "TypeScript",
    difficulty: "Intermediate",
    topic: "Generics",
    question: "What are generics in TypeScript, and when would you use them?",
    answer:
      "Generics allow reusable functions, classes and interfaces to work with different types while preserving type safety. They are useful for reusable API response types and utility functions.",
    status: "Needs Revision",
  },
  {
    id: "Q-006",
    category: "System Design",
    difficulty: "Advanced",
    topic: "Architecture",
    question: "How would you design a scalable job application tracking platform?",
    answer:
      "Start with requirements, define domain entities, establish API contracts, choose a modular architecture, design database indexes, add authentication and authorization, and plan caching, observability and scaling.",
    status: "Not Started",
  },
  {
    id: "Q-007",
    category: "JavaScript",
    difficulty: "Beginner",
    topic: "Promises",
    question: "What is the difference between Promise.all and Promise.allSettled?",
    answer:
      "Promise.all rejects as soon as one input rejects. Promise.allSettled waits for every input to settle and returns each result with its status.",
    status: "Mastered",
  },
  {
    id: "Q-008",
    category: "React",
    difficulty: "Intermediate",
    topic: "Hooks",
    question: "What is the difference between useMemo and useCallback?",
    answer:
      "useMemo caches a calculated value between renders. useCallback caches a function definition between renders.",
    status: "Not Started",
  },
];