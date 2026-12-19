import {
  useGetMyActionsQuery,
} from "../agentActionApi";

function ActionHistory() {
  const { data, isLoading, error } =
    useGetMyActionsQuery("pending");

  if (isLoading) return <p>Loading approvals...</p>;

  if (error) return <p>Unable to load approvals.</p>;

  const actions = data?.data || [];

  if (!actions.length) {
    return <p>No pending actions.</p>;
  }

  return (
    <div>
      {actions.map((action) => (
        <ActionApprovalCard
          key={action._id}
          action={action}
        />
      ))}
    </div>
  );
}

export default ActionHistory;