
import ApiError from "../../../utils/ApiError.js";
import MockInterview from "./mock-interview.model.js";
import mockInterviewRepository from "./mock-interview.repository.js";

import GeneratedQuestionSet from "../ai-generation/generated-question-set.model.js";

import {
  generateStructuredAI,
} from "../../ai/ai.service.js";

import {
  mockInterviewTurnJsonSchema,
  mockInterviewReportJsonSchema,
} from "./mock-interview.schema.js";

import {
  mockInterviewTurnPrompt,
  mockInterviewReportPrompt,
} from "./mock-interview.prompt.js";

const startMockInterview = async ({ userId, questionSetId, difficulty }) => {
  const questionSet = await GeneratedQuestionSet.findOne({
    _id: questionSetId,
    user: userId,
  });

  if (!questionSet) {
    throw new ApiError(404, "Question set not found");
  }

  if (!questionSet.questions?.length) {
    throw new ApiError(400, "Question set has no questions");
  }

  const questions = questionSet.questions.map((item) => ({
    questionId: item._id?.toString() || null,
    questionText: item.question,
    questionType: item.questionType || "technical",
    difficulty: item.difficulty || difficulty || "intermediate",
    answerGuidance: item.answerGuidance || "",
    keyPoints: item.keyPoints || [],
    relatedSkill: item.relatedSkill || "general",
  }));

  const firstQuestion = questions[0];

  const session = await mockInterviewRepository.create({
    user: userId,
    questionSet: questionSet._id,
    title: questionSet.title || "Mock Interview",
    role: questionSet.role || "Full Stack Developer",
    difficulty: difficulty || "advanced",
    status: "active",
    questions,
    currentQuestionIndex: 0,
    followUpsUsed: 0,
    currentQuestion: {
      questionId: firstQuestion.questionId,
      questionText: firstQuestion.questionText,
      questionType: firstQuestion.questionType,
      difficulty: firstQuestion.difficulty,
      relatedSkill: firstQuestion.relatedSkill,
    },
  });

  return session;
};

const submitAnswer = async ({ sessionId, userId, answer }) => {
  const session = await mockInterviewRepository.findByIdForUser(
    sessionId,
    userId
  );

  if (!session) {
    throw new ApiError(404, "Mock interview session not found");
  }

  if (session.status !== "active") {
    throw new ApiError(400, "This interview session is not active");
  }

  if (!session.currentQuestion?.questionText) {
    throw new ApiError(
      400,
      "No pending question. Complete the interview to view your report."
    );
  }

  const currentQuestion = session.currentQuestion;

  const baseQuestion = session.questions[session.currentQuestionIndex];

  const aiResult = await generateStructuredAI({
    systemPrompt:
      "You are a fair, professional and constructive technical interviewer.",
    userPrompt: mockInterviewTurnPrompt({
      role: session.role,
      difficulty: currentQuestion.difficulty,
      question: currentQuestion.questionText,
      answerGuidance: baseQuestion?.answerGuidance || "",
      keyPoints: baseQuestion?.keyPoints || [],
      candidateAnswer: answer,
    }),
    schemaName: "mock_interview_turn",
    jsonSchema: mockInterviewTurnJsonSchema,
  });

  const evaluation = aiResult.data;

  session.transcript.push({
    questionId: currentQuestion.questionId,
    questionText: currentQuestion.questionText,
    questionType: currentQuestion.questionType,
    difficulty: currentQuestion.difficulty,
    relatedSkill: currentQuestion.relatedSkill || "general",
    answer,
    answeredAt: new Date(),
    feedback: {
      overallScore: evaluation.overallScore,
      technicalAccuracy: evaluation.technicalAccuracy,
      completeness: evaluation.completeness,
      clarity: evaluation.clarity,
      practicalUnderstanding: evaluation.practicalUnderstanding,
      summary: evaluation.summary,
      strengths: evaluation.strengths,
      improvements: evaluation.improvements,
      missingConcepts: evaluation.missingConcepts,
      improvedAnswer: evaluation.improvedAnswer,
    },
    followUpQuestion: evaluation.askFollowUp
      ? evaluation.followUpQuestion
      : null,
  });

  let nextQuestion = null;

  const canAskFollowUp =
    evaluation.askFollowUp &&
    evaluation.followUpQuestion &&
    session.followUpsUsed < 1;

  if (canAskFollowUp) {
    session.followUpsUsed += 1;

    nextQuestion = {
      questionId: currentQuestion.questionId,
      questionText: evaluation.followUpQuestion,
      questionType: "follow_up",
      difficulty: currentQuestion.difficulty,
    };
  } else {
    session.currentQuestionIndex += 1;
    session.followUpsUsed = 0;

    const nextBaseQuestion =
      session.questions[session.currentQuestionIndex];

    if (nextBaseQuestion) {
      nextQuestion = {
        questionId: nextBaseQuestion.questionId,
        questionText: nextBaseQuestion.questionText,
        questionType: nextBaseQuestion.questionType,
        difficulty: nextBaseQuestion.difficulty,
        relatedSkill: nextBaseQuestion.relatedSkill || "general",
      };
    }
  }

  session.currentQuestion = nextQuestion || {
    questionId: null,
    questionText: "",
    questionType: "technical",
    difficulty: session.difficulty,
  };

  await mockInterviewRepository.save(session);

  return {
    evaluation,
    nextQuestion,
    interviewCompleted: !nextQuestion,
    answeredQuestions: session.transcript.length,
    totalQuestions: session.questions.length,
  };
};

const getSession = async ({ sessionId, userId }) => {
  const session = await mockInterviewRepository.findByIdForUser(
    sessionId,
    userId
  );

  if (!session) {
    throw new ApiError(404, "Mock interview session not found");
  }

  return session;
};

const getSessions = async (userId) =>
  mockInterviewRepository.findAllForUser(userId);

const pauseSession = async ({ sessionId, userId }) => {
  const session = await getSession({ sessionId, userId });

  if (session.status !== "active") {
    throw new ApiError(400, "Only active interviews can be paused");
  }

  session.status = "paused";
  await mockInterviewRepository.save(session);

  return session;
};

const resumeSession = async ({ sessionId, userId }) => {
  const session = await getSession({ sessionId, userId });

  if (session.status !== "paused") {
    throw new ApiError(400, "Only paused interviews can be resumed");
  }

  session.status = "active";
  await mockInterviewRepository.save(session);

  return session;
};

const completeSession = async ({ sessionId, userId }) => {
  const session = await getSession({ sessionId, userId });

  if (session.status === "completed") {
    return session;
  }

  if (session.status !== "active" && session.status !== "paused") {
    throw new ApiError(400, "Interview cannot be completed");
  }

  if (!session.transcript.length) {
    throw new ApiError(400, "Answer at least one question before completing");
  }

  const aiResult = await generateStructuredAI({
    systemPrompt:
      "You are an experienced technical interview assessor.",
    userPrompt: mockInterviewReportPrompt({
      role: session.role,
      transcript: session.transcript.map((item) => ({
        question: item.questionText,
        answer: item.answer,
        feedback: item.feedback,
      })),
    }),
    schemaName: "mock_interview_report",
    jsonSchema: mockInterviewReportJsonSchema,
  });

  session.report = aiResult.data;
  session.status = "completed";
  session.completedAt = new Date();

  await mockInterviewRepository.save(session);

  return session;
};

const getReport = async ({ sessionId, userId }) => {
  const session = await getSession({ sessionId, userId });

  if (session.status !== "completed" || !session.report) {
    throw new ApiError(400, "Interview report is not available yet");
  }

  return {
    sessionId: session._id,
    title: session.title,
    role: session.role,
    report: session.report,
    transcript: session.transcript,
    completedAt: session.completedAt,
  };
};

export default {
  startMockInterview,
  submitAnswer,
  getSession,
  getSessions,
  pauseSession,
  resumeSession,
  completeSession,
  getReport,
};
