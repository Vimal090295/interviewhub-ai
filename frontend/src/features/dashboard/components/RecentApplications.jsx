
import { ArrowRight } from "lucide-react";

import { recentApplications } from "../data/dashboardData";

const RecentApplications = () => {
  return (
    <section className="dashboard-card applications-card">
      <div className="section-heading">
        <div>
          <h3>Recent Applications</h3>
          <p>Your latest job application activity</p>
        </div>

        <button className="text-link">
          View all <ArrowRight size={15} />
        </button>
      </div>

      <div className="table-wrapper">
        <table className="applications-table">
          <thead>
            <tr>
              <th>Company / Position</th>
              <th>Applied Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {recentApplications.map((application) => (
              <tr key={application.id}>
                <td>
                  <strong>{application.company}</strong>
                  <span>{application.position}</span>
                </td>

                <td>{application.date}</td>

                <td>
                  <span
                    className={`status-badge status-${application.status.toLowerCase()}`}
                  >
                    {application.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default RecentApplications;
