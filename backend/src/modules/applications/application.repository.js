
import Application from "./application.model.js";

const create = (data) => Application.create(data);

const findByIdForUser = (id, userId) =>
  Application.findOne({ _id: id, user: userId });

const updateByIdForUser = (id, userId, updateData) =>
  Application.findOneAndUpdate(
    { _id: id, user: userId },
    { $set: updateData },
    {
      new: true,
      runValidators: true,
    }
  );

const deleteByIdForUser = (id, userId) =>
  Application.findOneAndDelete({ _id: id, user: userId });

const findAllForUser = async (userId, filters) => {
  const {
    page,
    limit,
    search,
    status,
    workMode,
    employmentType,
    sortBy,
    sortOrder,
  } = filters;

  const query = { user: userId };

  if (status) query.status = status;
  if (workMode) query.workMode = workMode;
  if (employmentType) query.employmentType = employmentType;

  if (search) {
    const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const searchRegex = new RegExp(escapedSearch, "i");

    query.$or = [
      { company: searchRegex },
      { role: searchRegex },
      { location: searchRegex },
      { tags: searchRegex },
    ];
  }

  const sort = {
    [sortBy]: sortOrder === "asc" ? 1 : -1,
  };

  const skip = (page - 1) * limit;

  const [applications, total] = await Promise.all([
    Application.find(query)
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .lean(),

    Application.countDocuments(query),
  ]);

  return { applications, total };
};

const getStatusCounts = async (userId) => {
  const counts = await Application.aggregate([
    { $match: { user: userId } },
    {
      $group: {
        _id: "$status",
        count: { $sum: 1 },
      },
    },
  ]);

  return counts;
};

const applicationRepository = {
  create,
  findByIdForUser,
  updateByIdForUser,
  deleteByIdForUser,
  findAllForUser,
  getStatusCounts,
};

export default applicationRepository;
