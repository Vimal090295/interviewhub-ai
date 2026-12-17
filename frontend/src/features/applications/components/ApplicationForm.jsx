import { useEffect, useState } from "react";

const emptyForm = {
  company: "",
  role: "",
  location: "",
  jobType: "Full-time",
  source: "LinkedIn",
  appliedDate: new Date().toISOString().slice(0, 10),
  status: "Applied",
  jobUrl: "",
  notes: "",
};

const ApplicationForm = ({
  initialData,
  onSubmit,
  onClose,
}) => {
  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    setFormData(initialData || emptyForm);
  }, [initialData]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="application-modal-backdrop">
      <div className="application-modal">
        <div className="application-modal-header">
          <div>
            <h2>
              {initialData ? "Edit Application" : "Add Application"}
            </h2>
            <p>Enter the job application details.</p>
          </div>

          <button type="button" onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="application-form-grid">
            <label>
              Company *
              <input
                name="company"
                value={formData.company}
                onChange={handleChange}
                required
                maxLength={100}
                placeholder="e.g. Google"
              />
            </label>

            <label>
              Job Title *
              <input
                name="role"
                value={formData.role}
                onChange={handleChange}
                required
                maxLength={120}
                placeholder="e.g. Senior React Developer"
              />
            </label>

            <label>
              Location *
              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
                maxLength={100}
                placeholder="e.g. Chennai / Remote"
              />
            </label>

            <label>
              Applied Date *
              <input
                type="date"
                name="appliedDate"
                value={formData.appliedDate}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Job Type
              <select
                name="jobType"
                value={formData.jobType}
                onChange={handleChange}
              >
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Contract</option>
                <option>Remote</option>
                <option>Hybrid</option>
              </select>
            </label>

            <label>
              Application Source
              <select
                name="source"
                value={formData.source}
                onChange={handleChange}
              >
                <option>LinkedIn</option>
                <option>Company Website</option>
                <option>Referral</option>
                <option>Recruiter</option>
                <option>Other</option>
              </select>
            </label>

            <label>
              Status
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option>Applied</option>
                <option>Shortlisted</option>
                <option>Interview</option>
                <option>Offer</option>
                <option>Rejected</option>
              </select>
            </label>

            <label>
              Job URL
              <input
                type="url"
                name="jobUrl"
                value={formData.jobUrl}
                onChange={handleChange}
                placeholder="https://..."
              />
            </label>
          </div>

          <label className="application-notes-field">
            Notes
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={3}
              maxLength={1000}
              placeholder="Add recruiter details, interview updates, etc."
            />
          </label>

          <div className="application-form-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="primary-button">
              {initialData ? "Save Changes" : "Create Application"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ApplicationForm;