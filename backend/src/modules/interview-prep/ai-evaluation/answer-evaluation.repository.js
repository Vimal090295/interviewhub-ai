
import AnswerEvaluation from "./answer-evaluation.model.js";

const create = (data) => AnswerEvaluation.create(data);

const findByIdForUser = (evaluationId, userId) =>
  AnswerEvaluation.findOne({
    _id: evaluationId,
    user: userId,
  });

const findHistory = ({
  questionSet,
  questionId,
  userId,
}) =>
  AnswerEvaluation.find({
    questionSet,
    questionId,
    user: userId,
  })
    .sort({ createdAt: -1 })
    .limit(50);

export default {
  create,
  findByIdForUser,
  findHistory,
};
