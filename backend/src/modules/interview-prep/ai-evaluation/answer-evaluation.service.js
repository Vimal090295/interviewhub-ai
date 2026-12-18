
import ApiError from "../../../utils/ApiError.js";

import GeneratedQuestionSet from
  "../ai-generation/generated-question-set.model.js";

import AnswerEvaluation from "./answer-evaluation.model.js";

import evaluationRepository from "./answer-evaluation.repository.js";

import { generateStructuredAI } from "../../ai/ai.service.js";

import {
  answerEvaluationSystemPrompt,
  buildAnswerEvaluationPrompt,
} from "./answer-evaluation.prompt.js";

import {
  answerEvaluationJsonSchema,
} from "./answer-evaluation.schema.js";

const evaluateAnswer = async ({
  setId,
  questionId,
  userId,
  candidateAnswer,
}) => {
  // 1. Find the question set owned by the authenticated user.
  const questionSet = await GeneratedQuestionSet.findOne({
    _id: setId,
    user: userId,
  });

  if (!questionSet) {
    throw new ApiError(404, "Generated question set not found");
  }

  // 2. Find the question inside this set.
  const question = questionSet.questions.id(questionId);

  if (!question) {
    throw new ApiError(404, "Question not found in this set");
  }

  // 3. Ask the AI provider to evaluate the candidate's answer.
  const aiResponse = await generateStructuredAI({
    systemPrompt: answerEvaluationSystemPrompt,
    userPrompt: buildAnswerEvaluationPrompt({
      question: question.question,
      answerGuidance: question.answerGuidance,
      keyPoints: question.keyPoints,
      difficulty: question.difficulty,
      candidateAnswer,
    }),
    schemaName: "interview_answer_evaluation",
    jsonSchema: answerEvaluationJsonSchema,
  });

  const result = aiResponse.data;

  // 4. Persist the evaluation.
  const evaluation = await evaluationRepository.create({
    user: userId,
    questionSet: setId,
    questionId: question._id,
    questionText: question.question,
    candidateAnswer,
    difficulty: question.difficulty,

    scores: {
      overall: result.overallScore,
      technicalAccuracy: result.technicalAccuracy,
      completeness: result.completeness,
      clarity: result.clarity,
      practicalUnderstanding: result.practicalUnderstanding,
    },

    verdict: result.verdict,

    feedback: {
      summary: result.summary,
      strengths: result.strengths,
      improvements: result.improvements,
      missingConcepts: result.missingConcepts,
      technicalCorrections: result.technicalCorrections,
      improvedAnswer: result.improvedAnswer,
      followUpQuestions: result.followUpQuestions,
    },

    provider: aiResponse.metadata.provider,
    model: aiResponse.metadata.model,
    responseId: aiResponse.metadata.responseId,

    usage: {
      inputTokens: aiResponse.metadata.inputTokens,
      outputTokens: aiResponse.metadata.outputTokens,
      totalTokens: aiResponse.metadata.totalTokens,
    },
  });

  return evaluation;
};

const getEvaluationHistory = async ({
  setId,
  questionId,
  userId,
}) => {
  // Verify ownership and that the question belongs to the set.
  const questionSet = await GeneratedQuestionSet.findOne({
    _id: setId,
    user: userId,
  });

  if (!questionSet) {
    throw new ApiError(404, "Generated question set not found");
  }

  if (!questionSet.questions.id(questionId)) {
    throw new ApiError(404, "Question not found in this set");
  }

  return evaluationRepository.findHistory({
    questionSet: setId,
    questionId,
    userId,
  });
};

const getEvaluation = async ({ evaluationId, userId }) => {
  const evaluation = await evaluationRepository.findByIdForUser(
    evaluationId,
    userId
  );

  if (!evaluation) {
    throw new ApiError(404, "Evaluation not found");
  }

  return evaluation;
};

export default {
  evaluateAnswer,
  getEvaluationHistory,
  getEvaluation,
};
