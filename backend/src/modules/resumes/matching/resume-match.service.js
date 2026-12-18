
import ApiError from "../../../utils/ApiError.js";

import resumeRepository from "../resume.repository.js";
import resumeStorage from "../resume.storage.js";

import { extractResumeText } from "../analysis/resume-text-extractor.js";

import { generateStructuredAI } from "../../ai/ai.service.js";

import {
  resumeMatchSystemPrompt,
  buildResumeMatchPrompt,
} from "./resume-match.prompt.js";

import { resumeMatchJsonSchema } from "./resume-match.schema.js";

import matchRepository from "./resume-match.repository.js";

const createMatch = async ({
  resumeId,
  userId,
  jobDescription,
}) => {
  // 1. Verify ownership.
  const resume = await resumeRepository.findOwnedById(
    resumeId,
    userId
  );

  if (!resume) {
    throw new ApiError(404, "Resume not found");
  }

  // 2. Prevent another active match for the same resume.
  const existing = await matchRepository.findProcessing(
    resumeId,
    userId
  );

  if (existing) {
    throw new ApiError(
      409,
      "A matching request is already processing"
    );
  }

  // 3. Create a processing record.
  const match = await matchRepository.create({
    user: userId,
    resume: resumeId,
    jobDescription,
    status: "processing",
  });

  try {
    // 4. Retrieve the uploaded resume.
    const buffer = await resumeStorage.getBuffer(
      resume.storageKey
    );

    // 5. Extract resume text using Task 28.
    const resumeText = await extractResumeText({
      buffer,
      mimeType: resume.mimeType,
    });

    // 6. Generate structured comparison.
    const aiResponse = await generateStructuredAI({
      systemPrompt: resumeMatchSystemPrompt,
      userPrompt: buildResumeMatchPrompt({
        resumeText,
        jobDescription,
      }),
      schemaName: "resume_job_match",
      jsonSchema: resumeMatchJsonSchema,
    });

    // 7. Save the AI result.
    const completed = await matchRepository.markCompleted(
      match._id,
      aiResponse.data,
      aiResponse.metadata
    );

    return completed;
  } catch (error) {
    await matchRepository.markFailed(
      match._id,
      "Resume matching failed"
    );

    throw error;
  }
};

const getMatchHistory = async ({ resumeId, userId }) => {
  const resume = await resumeRepository.findOwnedById(
    resumeId,
    userId
  );

  if (!resume) {
    throw new ApiError(404, "Resume not found");
  }

  return matchRepository.findAllForResume(resumeId, userId);
};

const getMatchById = async ({
  resumeId,
  matchId,
  userId,
}) => {
  const resume = await resumeRepository.findOwnedById(
    resumeId,
    userId
  );

  if (!resume) {
    throw new ApiError(404, "Resume not found");
  }

  const match = await matchRepository.findByIdForUser(
    matchId,
    resumeId,
    userId
  );

  if (!match) {
    throw new ApiError(404, "Match report not found");
  }

  return match;
};

export default {
  createMatch,
  getMatchHistory,
  getMatchById,
};
