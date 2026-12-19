import {
  useApproveActionMutation,
  useRejectActionMutation,
} from "../agentActionApi";

function ActionApprovalCard({ action }) {
  const [approveAction, { isLoading: approving }] =
    useApproveActionMutation();

  const [rejectAction, { isLoading: rejecting }] =
    useRejectActionMutation();

  const handleApprove = async () => {
    try {
      await approveAction(action._id).unwrap();
    } catch (error) {
      console.error("Approval failed", error);
    }
  };

  const handleReject = async () => {
    try {
      await rejectAction(action._id).unwrap();
    } catch (error) {
      console.error("Rejection failed", error);
    }
  };

  const expired = new Date(action.expiresAt) <= new Date();

  return (
    <div className="action-approval-card">
      <h3>{action.title}</h3>

      <p>{action.description}</p>

      <p>
        Permission: {action.permission}
      </p>

      <p>
        Status: {expired ? "Expired" : action.status}
      </p>

      <p>
        Expires: {new Date(action.expiresAt).toLocaleString()}
      </p>

      {action.status === "pending" && !expired && (
        <div>
          <button
            type="button"
            disabled={approving || rejecting}
            onClick={handleApprove}
          >
            {approving ? "Executing..." : "Approve and execute"}
          </button>

          <button
            type="button"
            disabled={approving || rejecting}
            onClick={handleReject}
          >
            {rejecting ? "Rejecting..." : "Reject"}
          </button>
        </div>
      )}
    </div>
  );
}

export default ActionApprovalCard;