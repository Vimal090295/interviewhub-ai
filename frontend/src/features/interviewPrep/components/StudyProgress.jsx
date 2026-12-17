import { Target, CheckCircle2, RotateCcw, BookOpen } from "lucide-react";

const StudyProgress = ({ progress }) => {
  const items = [
    {
      label: "Mastered",
      value: progress.mastered,
      icon: CheckCircle2,
      className: "progress-mastered",
    },
    {
      label: "Needs Revision",
      value: progress.revision,
      icon: RotateCcw,
      className: "progress-revision",
    },
    {
      label: "Not Started",
      value: progress.notStarted,
      icon: BookOpen,
      className: "progress-not-started",
    },
  ];

  return (
    <div className="study-progress-card">
      <div className="study-progress-heading">
        <div>
          <h3>Study Progress</h3>
          <p>Your interview preparation overview.</p>
        </div>

        <Target size={22} />
      </div>

      <div className="study-progress-total">
        <strong>{progress.percentage}%</strong>
        <span>Questions mastered</span>
      </div>

      <div className="study-progress-track">
        <div
          className="study-progress-value"
          style={{ width: `${progress.percentage}%` }}
        />
      </div>

      <div className="study-progress-breakdown">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.label} className={item.className}>
              <div>
                <Icon size={17} />
                <span>{item.label}</span>
              </div>

              <strong>{item.value}</strong>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StudyProgress;