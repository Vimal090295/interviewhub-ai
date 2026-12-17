import { useState } from "react";

const initialForm = {
  company: "",
  role: "",
  date: "",
  time: "",
  type: "Technical",
  mode: "Online",
  notes: "",
};

const InterviewScheduleForm = ({ onSubmit, onClose }) => {
  const [formData, setFormData] = useState(initialForm);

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
    onClose();
  };

  const today = new Date().toLocaleDateString("en-CA");

  return (
    <div className="application-modal-backdrop">
      <div className="application-modal">
        <div className="application-modal-header">
          <div>
            <h2>Schedule Interview</h2>
            <p>Add your upcoming interview details.</p>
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
                placeholder="Company name"
              />
            </label>

            <label>
              Job Role *
              <input
                name="role"
                value={formData.role}
                onChange={handleChange}
                required
                maxLength={120}
                placeholder="Job title"
              />
            </label>

            <label>
              Interview Date *
              <input
                type="date"
                name="date"
                min={today}
                value={formData.date}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Interview Time *
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Interview Type
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
              >
                <option>Technical</option>
                <option>HR</option>
                <option>Managerial</option>
                <option>System Design</option>
                <option>Other</option>
              </select>
            </label>

            <label>
              Interview Mode
              <select
                name="mode"
                value={formData.mode}
                onChange={handleChange}
              >
                <option>Online</option>
                <option>Onsite</option>
                <option>Phone</option>
              </select>
            </label>
          </div>

          <label className="application-notes-field">
            Preparation Notes
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={3}
              maxLength={1000}
              placeholder="Topics to prepare..."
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
              Schedule Interview
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InterviewScheduleForm;