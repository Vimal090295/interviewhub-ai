
import GeneratedQuestionSet from "./generated-question-set.model.js";

const create = (data) => GeneratedQuestionSet.create(data);

const findByIdForUser = (setId, userId) =>
  GeneratedQuestionSet.findOne({
    _id: setId,
    user: userId,
  });

const findAllForUser = (userId) =>
  GeneratedQuestionSet.find({ user: userId })
    .select("-questions.answerGuidance")
    .sort({ createdAt: -1 });

const updateQuestionProgress = ({
  setId,
  questionId,
  userId,
  updates,
}) =>
  GeneratedQuestionSet.findOneAndUpdate(
    {
      _id: setId,
      user: userId,
      "questions._id": questionId,
    },
    {
      $set: Object.fromEntries(
        Object.entries(updates).map(([key, value]) => [
          `questions.$.${key}`,
          value,
        ])
      ),
    },
    { new: true }
  );

export default {
  create,
  findByIdForUser,
  findAllForUser,
  updateQuestionProgress,
};
