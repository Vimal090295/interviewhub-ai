
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const StatCard = ({
  title,
  value,
  change,
  description,
  icon: Icon,
  trend = "up",
}) => {
  const TrendIcon =
    trend === "up" ? ArrowUpRight : ArrowDownRight;

  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <div>
          <p className="stat-label">{title}</p>
          <h2>{value}</h2>
        </div>

        <div className="stat-icon">
          {Icon && <Icon size={21} />}
        </div>
      </div>

      <div className="stat-card-footer">
        <span className={`trend trend-${trend}`}>
          <TrendIcon size={15} />
          {change}
        </span>

        <span>{description}</span>
      </div>
    </div>
  );
};

export default StatCard;
