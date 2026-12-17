const ApplicationDetails = ({ application, onClose, onEdit }) => {
  if (!application) return null;

  const fields = [
    ["Company", application.company],
    ["Role", application.role],
    ["Location", application.location],
    ["Job Type", application.jobType],
    ["Source", application.source],
    ["Applied Date", application.appliedDate],
    ["Status", application.status],
    ["Job URL", application.jobUrl || "Not provided"],
    ["Notes", application.notes || "No notes"],
  ];

  return (
    <div className="application-modal-backdrop">
      <div className="application-modal">
        <div className="application-modal-header">
          <div>
            <h2>{application.company}</h2>
            <p>{application.role}</p>
          </div>

          <button onClick={onClose}>✕</button>
        </div>

        <div className="application-details-grid">
          {fields.map(([label, value]) => (
            <div className="application-detail-item" key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>

        <div className="application-form-actions">
          <button className="secondary-button" onClick={onClose}>
            Close
          </button>
          <button
            className="primary-button"
            onClick={() => onEdit(application)}
          >
            Edit Application
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApplicationDetails;