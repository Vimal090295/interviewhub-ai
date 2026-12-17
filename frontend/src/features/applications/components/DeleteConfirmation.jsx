import { AlertTriangle } from "lucide-react";

const DeleteConfirmation = ({
  application,
  onConfirm,
  onCancel,
}) => {
  if (!application) return null;

  return (
    <div className="application-modal-backdrop">
      <div className="delete-confirmation">
        <div className="delete-icon">
          <AlertTriangle size={26} />
        </div>

        <h2>Delete application?</h2>

        <p>
          Are you sure you want to delete your application at{" "}
          <strong>{application.company}</strong> for{" "}
          <strong>{application.role}</strong>?
        </p>

        <p>This action cannot be undone.</p>

        <div className="application-form-actions">
          <button className="secondary-button" onClick={onCancel}>
            Cancel
          </button>

          <button className="danger-button" onClick={onConfirm}>
            Delete Application
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmation;