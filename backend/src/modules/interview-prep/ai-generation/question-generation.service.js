
import ApiError from "../../../utils/ApiError.js";

import resumeRepository from "../../resumes/resume.repository.js";
import resumeStorage from "../../resumes/resume.storage.js";

import { extractResumeText } from
  "../../resumes/analysis/resume-text-extractor.js";

import matchRepository from
  "../../resumes/matching/resume-match.repository.js";

import { generateStructuredAI } from "../../ai/ai.service.js";

import {
  questionGenerationSystemPrompt,
  buildQuestionGenerationPrompt,
} from "./question-generation.prompt.js";

import {
  questionGenerationJsonSchema,
} from "./question-generation.schema.js";

import questionSetRepository from
  "./question-generation.repository.js";

const generateQuestions = async ({
  userId,
  resumeId,
  matchId,
  questionCount,
  difficulty,
  includeBehavioral,
}) => {
  // 1. Verify resume ownership.
  const resume = await resumeRepository.findOwnedById(
    resumeId,
    userId
  );

  if (!resume) {
    throw new ApiError(404, "Resume not found");
  }

  // 2. Verify that the match report belongs to this user and resume.
  const match = await matchRepository.findByIdForUser(
    matchId,
    resumeId,
    userId
  );

  if (!match || match.status !== "completed") {
    throw new ApiError(
      404,
      "Completed resume match report not found"
    );
  }

  // 3. Retrieve and extract resume text.
  const buffer = await resumeStorage.getBuffer(resume.storageKey);

  const resumeText = await extractResumeText({
    buffer,
    mimeType: resume.mimeType,
  });

  // 4. Generate personalized interview questions.
  const aiResponse = await generateStructuredAI({
    systemPrompt: questionGenerationSystemPrompt,
    userPrompt: buildQuestionGenerationPrompt({
      resumeText,
      jobDescription: match.jobDescription,
      matchReport: match.result,
      questionCount,
      difficulty,
      includeBehavioral,
    }),
    schemaName: "personalized_interview_questions",
    jsonSchema: questionGenerationJsonSchema,
  });

  const generated = aiResponse.data;

  // 5. Validate the generated quantity.
  if (
    !Array.isArray(generated.questions) ||
    generated.questions.length !== questionCount
  ) {
    throw new ApiError(
      502,
      "AI did not generate the requested number of questions"
    );
  }

  // 6. Persist the question set.
  const questionSet = await questionSetRepository.create({
    user: userId,
    resume: resumeId,
    resumeMatch: matchId,
    title: generated.title,
    role: generated.role,
    questions: generated.questions,
    generationConfig: {
      questionCount,
      difficulty,
      includeBehavioral,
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

  return questionSet;
};

const getQuestionSet = async ({ setId, userId }) => {
  const set = await questionSetRepository.findByIdForUser(
    setId,
    userId
  );

  if (!set) {
    throw new ApiError(404, "Generated question set not found");
  }

  return set;
};

const getQuestionSets = async ({ userId }) => {
  return questionSetRepository.findAllForUser(userId);
};

const updateQuestionProgress = async ({
  setId,
  questionId,
  userId,
  updates,
}) => {
  const allowedUpdates = {};

  if (updates.status !== undefined) {
    allowedUpdates.status = updates.status;
  }

  if (updates.notes !== undefined) {
    allowedUpdates.notes = updates.notes;
  }

  if (updates.confidence !== undefined) {
    allowedUpdates.confidence = updates.confidence;
  }

  const updated = await questionSetRepository.updateQuestionProgress({
    setId,
    questionId,
    userId,
    updates: allowedUpdates,
  });

  if (!updated) {
    throw new ApiError(
      404,
      "Generated question or question set not found"
    );
  }

  return updated;
};

export default {
  generateQuestions,
  getQuestionSet,
  getQuestionSets,
  updateQuestionProgress,
};
