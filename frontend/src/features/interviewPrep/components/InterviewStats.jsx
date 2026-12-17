import {
  CalendarDays,
  BookOpen,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";

const InterviewStats = ({ interviews, progress }) => {
  const stats = [
    {
      title: "Upcoming Interviews",
      value: interviews.filter(
        (item) => item.status === "Scheduled"
      ).length,
      icon: CalendarDays,
    },
    {
      title: "Total Questions",
      value: progress.total,
      icon: BookOpen,
    },
    {
      title: "Mastered",
      value: progress.mastered,
      icon: CheckCircle2,
    },
    {
      title: "Needs Revision",
      value: progress.revision,
      icon: RotateCcw,
    },
  ];

  return (
    <div className="interview-stats-grid">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div className="interview-stat-card" key={stat.title}>
            <div className="interview-stat-icon">
              <Icon size={22} />
            </div>

            <span>{stat.title}</span>
            <strong>{stat.value}</strong>
          </div>
        );
      })}
    </div>
  );
};

export default InterviewStats;