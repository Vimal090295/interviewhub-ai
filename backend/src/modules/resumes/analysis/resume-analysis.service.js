
import ApiError from "../../../utils/ApiError.js";
import resumeRepository from "../resume.repository.js";
import resumeStorage from "../resume.storage.js";
import analysisRepository from "./resume-analysis.repository.js";
import { extractResumeText } from "./resume-text-extractor.js";
import {
  resumeAnalysisSystemPrompt,
  buildResumeAnalysisPrompt,
} from "./resume-analysis.prompt.js";
import { resumeAnalysisJsonSchema } from "./resume-analysis.schema.js";
import { generateStructuredAI } from "../../ai/ai.service.js";

const startAnalysis = async ({ resumeId, userId }) => {
  // 1. Confirm resume ownership.
  const resume = await resumeRepository.findOwnedById(
    resumeId,
    userId
  );

  if (!resume) {
    throw new ApiError(404, "Resume not found");
  }

  // 2. Prevent duplicate analysis requests while one is running.
  const existingProcessing =
    await analysisRepository.findProcessingForResume(
      resumeId,
      userId
    );

  if (existingProcessing) {
    throw new ApiError(
      409,
      "Analysis is already in progress for this resume"
    );
  }

  // 3. Create a processing record.
  const analysis = await analysisRepository.create({
    user: userId,
    resume: resumeId,
    status: "processing",
  });

  try {
    // 4. Read the existing uploaded file.
    const buffer = await resumeStorage.getBuffer(resume.storageKey);

    // 5. Extract readable text.
    const resumeText = await extractResumeText({
      buffer,
      mimeType: resume.mimeType,
    });

    // 6. Ask the configured AI provider for structured output.
    const aiResponse = await generateStructuredAI({
      systemPrompt: resumeAnalysisSystemPrompt,
      userPrompt: buildResumeAnalysisPrompt(resumeText),
      schemaName: "resume_analysis",
      jsonSchema: resumeAnalysisJsonSchema,
    });

    // 7. Persist the result and usage metadata.
    const completed = await analysisRepository.markCompleted(
      analysis._id,
      aiResponse.data,
      aiResponse.metadata
    );

    return completed;
  } catch (error) {
    // Avoid returning internal provider/storage errors to the client.
    await analysisRepository.markFailed(
      analysis._id,
      "Resume analysis failed"
    );

    throw error;
  }
};

const getLatestAnalysis = async ({ resumeId, userId }) => {
  const resume = await resumeRepository.findOwnedById(
    resumeId,
    userId
  );

  if (!resume) {
    throw new ApiError(404, "Resume not found");
  }

  return analysisRepository.findLatestForResume(resumeId, userId);
};

const getAnalysisHistory = async ({ resumeId, userId }) => {
  const resume = await resumeRepository.findOwnedById(
    resumeId,
    userId
  );

  if (!resume) {
    throw new ApiError(404, "Resume not found");
  }

  return analysisRepository.findAllForResume(resumeId, userId);
};

export default {
  startAnalysis,
  getLatestAnalysis,
  getAnalysisHistory,
};
