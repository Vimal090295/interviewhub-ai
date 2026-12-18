
import applicationRepository from "./application.repository.js";
import ApiError from "../../utils/ApiError.js";

const createApplication = async (userId, applicationData) => {
  return applicationRepository.create({
    ...applicationData,
    user: userId,
  });
};

const getApplications = async (userId, filters) => {
  const { applications, total } =
    await applicationRepository.findAllForUser(userId, filters);

  const totalPages = Math.ceil(total / filters.limit);

  return {
    applications,
    pagination: {
      page: filters.page,
      limit: filters.limit,
      total,
      totalPages,
      hasNextPage: filters.page < totalPages,
      hasPreviousPage: filters.page > 1,
    },
  };
};

const getApplicationById = async (userId, applicationId) => {
  const application = await applicationRepository.findByIdForUser(
    applicationId,
    userId
  );

  if (!application) {
    throw new ApiError(404, "Application not found");
  }

  return application;
};

const updateApplication = async (userId, applicationId, updateData) => {
  const application = await applicationRepository.updateByIdForUser(
    applicationId,
    userId,
    updateData
  );

  if (!application) {
    throw new ApiError(404, "Application not found");
  }

  return application;
};

const deleteApplication = async (userId, applicationId) => {
  const application = await applicationRepository.deleteByIdForUser(
    applicationId,
    userId
  );

  if (!application) {
    throw new ApiError(404, "Application not found");
  }

  return { id: application._id };
};

const applicationService = {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication,
};

export default applicationService;
