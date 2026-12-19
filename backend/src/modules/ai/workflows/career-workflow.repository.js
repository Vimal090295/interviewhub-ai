import CareerWorkflow from "./career-workflow.model.js";

export const createWorkflow = (data) => {
  return CareerWorkflow.create(data);
};

export const findWorkflowByIdForUser = ({
  workflowId,
  userId,
}) => {
  return CareerWorkflow.findOne({
    _id: workflowId,
    user: userId,
  });
};

export const findWorkflowsForUser = (userId) => {
  return CareerWorkflow.find({
    user: userId,
  })
    .select("-jobDescription -errorMessage")
    .sort({ createdAt: -1 })
    .limit(50)
    .lean();
};

export const updateWorkflow = ({
  workflowId,
  userId,
  updates,
}) => {
  return CareerWorkflow.findOneAndUpdate(
    {
      _id: workflowId,
      user: userId,
    },
    {
      $set: updates,
    },
    {
      new: true,
      runValidators: true,
    }
  );
};

export const updateWorkflowStep = async ({
  workflowId,
  userId,
  stepKey,
  updates,
}) => {
  const workflow = await CareerWorkflow.findOne({
    _id: workflowId,
    user: userId,
  });

  if (!workflow) {
    return null;
  }

  const step = workflow.steps.find(
    (item) => item.key === stepKey
  );

  if (!step) {
    return null;
  }

  Object.assign(step, updates);

  await workflow.save();

  return workflow;
};