import { Calendar, Clock, MapPin, Trash2 } from "lucide-react";

const UpcomingInterviewList = ({ interviews, onDelete }) => {
  const upcoming = interviews
    .filter((item) => item.status === "Scheduled")
    .sort(
      (a, b) =>
        new Date(`${a.date}T${a.time}`) -
        new Date(`${b.date}T${b.time}`)
    );

  if (upcoming.length === 0) {
    return (
      <div className="interview-empty">
        <p>No upcoming interviews scheduled.</p>
      </div>
    );
  }

  return (
    <div className="upcoming-interview-list">
      {upcoming.map((interview) => (
        <div className="upcoming-interview-item" key={interview.id}>
          <div className="interview-date-box">
            <strong>
              {new Date(
                `${interview.date}T00:00:00`
              ).getDate()}
            </strong>
            <span>
              {new Date(
                `${interview.date}T00:00:00`
              ).toLocaleDateString("en-IN", {
                month: "short",
              })}
            </span>
          </div>

          <div className="interview-info">
            <h4>{interview.company}</h4>
            <p>{interview.role}</p>

            <div className="interview-meta">
              <span>
                <Clock size={13} />
                {interview.time}
              </span>

              <span>
                <Calendar size={13} />
                {interview.type}
              </span>

              <span>
                <MapPin size={13} />
                {interview.mode}
              </span>
            </div>
          </div>

          <button
            type="button"
            title="Delete interview"
            onClick={() => onDelete(interview)}
          >
            <Trash2 size={17} />
          </button>
        </div>
      ))}
    </div>
  );
};

export default UpcomingInterviewList;