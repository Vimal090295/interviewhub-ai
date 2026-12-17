import { Eye, Pencil, Trash2 } from "lucide-react";

const ApplicationTable = ({
  applications,
  onView,
  onEdit,
  onDelete,
}) => {
  if (applications.length === 0) {
    return (
      <div className="applications-empty">
        <h3>No applications found</h3>
        <p>Try changing your search or status filter.</p>
      </div>
    );
  }

  return (
    <div className="applications-table-wrapper">
      <table className="applications-table">
        <thead>
          <tr>
            <th>Company</th>
            <th>Role</th>
            <th>Location</th>
            <th>Applied Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {applications.map((application) => (
            <tr key={application.id}>
              <td>
                <strong>{application.company}</strong>
              </td>
              <td>{application.role}</td>
              <td>{application.location}</td>
              <td>
                {new Date(
                  `${application.appliedDate}T00:00:00`
                ).toLocaleDateString("en-IN")}
              </td>
              <td>
                <span
                  className={`application-status status-${application.status.toLowerCase()}`}
                >
                  {application.status}
                </span>
              </td>
              <td>
                <div className="application-actions">
                  <button
                    title="View"
                    onClick={() => onView(application)}
                  >
                    <Eye size={17} />
                  </button>

                  <button
                    title="Edit"
                    onClick={() => onEdit(application)}
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    title="Delete"
                    onClick={() => onDelete(application)}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ApplicationTable;