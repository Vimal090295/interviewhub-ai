
import mongoose from "mongoose";
import { env } from "../src/config/env.js";
import Question from "../src/modules/interview-prep/question.model.js";

const questions = [
  {
    question: "What is an execution context in JavaScript?",
    answerGuidance:
      "Explain the global execution context, function execution context, creation phase, execution phase, lexical environment and call stack.",
    category: "javascript",
    difficulty: "intermediate",
    tags: ["execution-context", "call-stack", "javascript"],
    estimatedMinutes: 10,
  },
  {
    question: "Explain closures with a real-world example.",
    answerGuidance:
      "Explain lexical scope, retained references, data privacy and practical use cases such as counters and function factories.",
    category: "javascript",
    difficulty: "intermediate",
    tags: ["closures", "scope", "javascript"],
    estimatedMinutes: 10,
  },
  {
    question: "Explain the JavaScript event loop and microtasks versus macrotasks.",
    answerGuidance:
      "Discuss the call stack, browser or Node.js event loop, task queues, Promise callbacks, timers and execution ordering.",
    category: "javascript",
    difficulty: "advanced",
    tags: ["event-loop", "promises", "async"],
    estimatedMinutes: 15,
  },
  {
    question: "What are generics in TypeScript and when would you use them?",
    answerGuidance:
      "Explain reusable type-safe functions, generic constraints, interfaces and practical API response examples.",
    category: "typescript",
    difficulty: "intermediate",
    tags: ["generics", "type-safety"],
    estimatedMinutes: 10,
  },
  {
    question: "Explain React reconciliation and the Virtual DOM.",
    answerGuidance:
      "Discuss render and commit phases, element comparison, keys, reconciliation and how React determines updates.",
    category: "react",
    difficulty: "advanced",
    tags: ["reconciliation", "virtual-dom", "rendering"],
    estimatedMinutes: 15,
  },
  {
    question: "What is the difference between useMemo and useCallback?",
    answerGuidance:
      "Explain memoizing computed values versus function references, dependency arrays, referential equality and when memoization is useful.",
    category: "react",
    difficulty: "intermediate",
    tags: ["hooks", "performance", "memoization"],
    estimatedMinutes: 10,
  },
  {
    question: "Explain the Node.js event loop.",
    answerGuidance:
      "Discuss the event loop phases, timers, poll, check, close callbacks, process.nextTick and Promise microtasks.",
    category: "nodejs",
    difficulty: "advanced",
    tags: ["nodejs", "event-loop", "non-blocking"],
    estimatedMinutes: 15,
  },
  {
    question: "Explain Express middleware and the request lifecycle.",
    answerGuidance:
      "Explain middleware ordering, request and response objects, next(), error-handling middleware and route handlers.",
    category: "express",
    difficulty: "intermediate",
    tags: ["express", "middleware", "api"],
    estimatedMinutes: 10,
  },
  {
    question: "What is the difference between MongoDB embedding and referencing?",
    answerGuidance:
      "Discuss document relationships, access patterns, duplication, consistency, document size and when to choose each approach.",
    category: "mongodb",
    difficulty: "intermediate",
    tags: ["mongodb", "schema-design"],
    estimatedMinutes: 10,
  },
  {
    question: "How would you design a scalable notification system?",
    answerGuidance:
      "Discuss API boundaries, event-driven architecture, queues, retries, idempotency, persistence, delivery channels and observability.",
    category: "system-design",
    difficulty: "expert",
    tags: ["system-design", "queues", "scalability"],
    estimatedMinutes: 20,
  },
];

const seedQuestions = async () => {
  try {
    await mongoose.connect(env.MONGO_URI);

    for (const item of questions) {
      await Question.updateOne(
        { question: item.question },
        { $set: item },
        { upsert: true }
      );
    }

    console.log(`Seeded ${questions.length} interview questions.`);
  } catch (error) {
    console.error("Question seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedQuestions();
