
import mongoose from "mongoose";

const answerEvaluationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    questionSet: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "GeneratedQuestionSet",
      required: true,
      index: true,
    },

    questionId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },

    questionText: {
      type: String,
      required: true,
    },

    candidateAnswer: {
      type: String,
      required: true,
      maxlength: 10000,
    },

    difficulty: {
      type: String,
      required: true,
    },

    scores: {
      overall: Number,
      technicalAccuracy: Number,
      completeness: Number,
      clarity: Number,
      practicalUnderstanding: Number,
    },

    verdict: {
      type: String,
      enum: [
        "excellent",
        "good",
        "needs_improvement",
        "insufficient",
      ],
    },

    feedback: {
      summary: String,
      strengths: [String],
      improvements: [String],
      missingConcepts: [String],
      technicalCorrections: [String],
      improvedAnswer: String,
      followUpQuestions: [String],
    },

    provider: String,
    model: String,
    responseId: String,

    usage: {
      inputTokens: Number,
      outputTokens: Number,
      totalTokens: Number,
    },
  },
  { timestamps: true }
);

answerEvaluationSchema.index({
  user: 1,
  questionSet: 1,
  questionId: 1,
  createdAt: -1,
});

const AnswerEvaluation = mongoose.model(
  "AnswerEvaluation",
  answerEvaluationSchema
);

export default AnswerEvaluation;
