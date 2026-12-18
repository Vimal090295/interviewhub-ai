
import Interview from "./interview.model.js";

const create = (data) => Interview.create(data);

const findByIdForUser = (id, userId) =>
  Interview.findOne({ _id: id, user: userId });

const findAllForUser = async (userId, filters) => {
  const { page, limit, status, search, sortOrder } = filters;

  const query = { user: userId };

  if (status) query.status = status;

  if (search) {
    const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(escaped, "i");

    query.$or = [
      { company: regex },
      { role: regex },
    ];
  }

  const sortDirection = sortOrder === "asc" ? 1 : -1;
  const skip = (page - 1) * limit;

  const [interviews, total] = await Promise.all([
    Interview.find(query)
      .sort({ scheduledAt: sortDirection, createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),

    Interview.countDocuments(query),
  ]);

  return { interviews, total };
};

const updateByIdForUser = (id, userId, updateData) =>
  Interview.findOneAndUpdate(
    { _id: id, user: userId },
    { $set: updateData },
    { new: true, runValidators: true }
  );

const deleteByIdForUser = (id, userId) =>
  Interview.findOneAndDelete({ _id: id, user: userId });

const interviewRepository = {
  create,
  findByIdForUser,
  findAllForUser,
  updateByIdForUser,
  deleteByIdForUser,
};

export default interviewRepository;
