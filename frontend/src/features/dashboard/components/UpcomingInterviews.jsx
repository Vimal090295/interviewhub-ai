
import { CalendarDays, Clock, ArrowRight } from "lucide-react";

import { upcomingInterviews } from "../data/dashboardData";

const UpcomingInterviews = () => {
  return (
    <section className="dashboard-card">
      <div className="section-heading">
        <div>
          <h3>Upcoming Interviews</h3>
          <p>Your next interview sessions</p>
        </div>

        <button className="text-link">
          View all <ArrowRight size={15} />
        </button>
      </div>

      <div className="interview-list">
        {upcomingInterviews.map((interview) => (
          <div className="interview-item" key={interview.id}>
            <div className={`interview-icon ${interview.color}`}>
              <CalendarDays size={19} />
            </div>

            <div className="interview-details">
              <strong>{interview.company}</strong>
              <span>{interview.position}</span>

              <div className="interview-meta">
                <span>
                  <CalendarDays size={13} />
                  {interview.date}
                </span>

                <span>
                  <Clock size={13} />
                  {interview.time}
                </span>
              </div>
            </div>

            <span className="interview-type">
              {interview.type}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default UpcomingInterviews;
