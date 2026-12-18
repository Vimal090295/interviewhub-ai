
import Resume from "./resume.model.js";

const create = (data) => Resume.create(data);

const findByIdForUser = (id, userId) =>
  Resume.findOne({ _id: id, user: userId });

const findAllForUser = async (userId, { page, limit }) => {
  const query = { user: userId };
  const skip = (page - 1) * limit;

  const [resumes, total] = await Promise.all([
    Resume.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),

    Resume.countDocuments(query),
  ]);

  return { resumes, total };
};

const updateByIdForUser = (id, userId, updateData) =>
  Resume.findOneAndUpdate(
    { _id: id, user: userId },
    { $set: updateData },
    { new: true, runValidators: true }
  );

const deleteByIdForUser = (id, userId) =>
  Resume.findOneAndDelete({ _id: id, user: userId });

const findPrimaryForUser = (userId) =>
  Resume.findOne({ user: userId, isPrimary: true });

const clearPrimaryForUser = (userId) =>
  Resume.updateMany(
    { user: userId },
    { $set: { isPrimary: false } }
  );

const setPrimaryForUser = (id, userId) =>
  Resume.findOneAndUpdate(
    { _id: id, user: userId },
    { $set: { isPrimary: true } },
    { new: true }
  );

const findLatestForUser = (userId, excludeId) =>
  Resume.findOne({
    user: userId,
    _id: { $ne: excludeId },
  }).sort({ createdAt: -1 });

const resumeRepository = {
  create,
  findByIdForUser,
  findAllForUser,
  updateByIdForUser,
  deleteByIdForUser,
  findPrimaryForUser,
  clearPrimaryForUser,
  setPrimaryForUser,
  findLatestForUser,
};

export default resumeRepository;
