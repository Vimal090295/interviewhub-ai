
import StudyPlan from "./study-plan.model.js";

const create = (data) => StudyPlan.create(data);

const findByIdForUser = (planId, userId) =>
  StudyPlan.findOne({
    _id: planId,
    user: userId,
  });

const findAllForUser = (userId) =>
  StudyPlan.find({ user: userId })
    .select("-days.tasks.notes")
    .sort({ createdAt: -1 })
    .lean();

const save = (plan) => plan.save();

const deleteByIdForUser = (planId, userId) =>
  StudyPlan.findOneAndDelete({
    _id: planId,
    user: userId,
  });

export default {
  create,
  findByIdForUser,
  findAllForUser,
  save,
  deleteByIdForUser,
};
