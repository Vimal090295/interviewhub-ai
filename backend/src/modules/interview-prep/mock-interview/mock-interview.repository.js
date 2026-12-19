
import MockInterview from "./mock-interview.model.js";

const create = (data) => MockInterview.create(data);

const findByIdForUser = (sessionId, userId) =>
  MockInterview.findOne({
    _id: sessionId,
    user: userId,
  });

const findAllForUser = (userId) =>
  MockInterview.find({ user: userId })
    .select("-transcript.answer -transcript.feedback.improvedAnswer")
    .sort({ createdAt: -1 });

const save = (session) => session.save();

export default {
  create,
  findByIdForUser,
  findAllForUser,
  save,
};
