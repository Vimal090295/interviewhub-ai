// Connect these two functions to your actual Task 23
// application service methods.
//
// Required service contract:
//
// archiveApplication({ applicationId, userId, idempotencyKey })
// updateApplicationStatus({
//   applicationId,
//   userId,
//   status,
//   idempotencyKey
// })
//
// The underlying application service must verify ownership,
// validate status transitions and enforce business rules.

import * as applicationService from
  "../../../applications/application.service.js";

  import ApiError from "../../../../utils/ApiError.js";

export const executeApplicationAction = async ({
  actionType,
  arguments: actionArguments,
  userId,
  idempotencyKey,
}) => {
  await assertApplicationOwned({
    applicationId: actionArguments.applicationId,
    userId,
  });

  switch (actionType) {
    case "archive_application":
      return applicationService.archiveApplication({
        applicationId: actionArguments.applicationId,
        userId,
        idempotencyKey,
      });

    case "update_application_status":
      return applicationService.updateApplicationStatus({
        applicationId: actionArguments.applicationId,
        userId,
        status: actionArguments.status,
        idempotencyKey,
      });

    default:
      throw new Error("Unsupported application action");
  }
};

export const assertApplicationOwned = async ({
  applicationId,
  userId,
}) => {
  const application =
    await applicationService.getApplicationById(userId, applicationId);

  if (!application) {
    throw new ApiError(404, "Application not found");
  }

  return application;
};