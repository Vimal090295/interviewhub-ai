import { AlertTriangle } from "lucide-react";

const DeleteResumeConfirmation = ({
  resume,
  onConfirm,
  onCancel,
}) => {
  if (!resume) return null;

  return (
    <div className="application-modal-backdrop">
      <div className="delete-confirmation">
        <div className="delete-icon">
          <AlertTriangle size={26} />
        </div>

        <h2>Delete resume?</h2>

        <p>
          Are you sure you want to delete{" "}
          <strong>{resume.name}</strong>?
        </p>

        {resume.isPrimary && (
          <p>
            This is currently your primary resume. Deleting it will leave
            you without a primary resume.
          </p>
        )}

        <div className="application-form-actions">
          <button
            type="button"
            className="secondary-button"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button
            type="button"
            className="danger-button"
            onClick={onConfirm}
          >
            Delete Resume
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteResumeConfirmation;