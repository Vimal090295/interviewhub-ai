import { useState } from "react";
import {
  useGetCoachOverviewQuery,
  useGetCoachSkillsQuery,
  useGetCoachRecommendationsQuery,
  useGetCoachHistoryQuery,
} from "../features/coach/coachApi";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const MetricCard = ({ title, value, description }) => (
  <div className="coach-metric-card">
    <p>{title}</p>
    <h2>{value}</h2>
    <small>{description}</small>
  </div>
);

export default function CoachDashboardPage() {
  const [period, setPeriod] = useState("30d");

  const overviewQuery = useGetCoachOverviewQuery(period);
  const skillsQuery = useGetCoachSkillsQuery(period);
  const recommendationsQuery =
    useGetCoachRecommendationsQuery(period);
  const historyQuery = useGetCoachHistoryQuery({
    period,
    page: 1,
    limit: 10,
  });

  const overview = overviewQuery.data;
  const skills = skillsQuery.data?.skills || [];
  const recommendations =
    recommendationsQuery.data?.recommendations || [];
  const history = historyQuery.data?.sessions || [];

  const isLoading =
    overviewQuery.isLoading ||
    skillsQuery.isLoading ||
    recommendationsQuery.isLoading ||
    historyQuery.isLoading;

  const hasError =
    overviewQuery.isError ||
    skillsQuery.isError ||
    recommendationsQuery.isError ||
    historyQuery.isError;

  if (isLoading) {
    return <div className="coach-page">Loading coach analytics...</div>;
  }

  if (hasError) {
    return (
      <div className="coach-page">
        <h2>Unable to load coach analytics</h2>
        <p>Please check your connection and try again.</p>
        <button
          onClick={() => {
            overviewQuery.refetch();
            skillsQuery.refetch();
            recommendationsQuery.refetch();
            historyQuery.refetch();
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="coach-page">
      <div className="coach-header">
        <div>
          <h1>AI Interview Coach</h1>
          <p>
            Track your interview performance and identify what to
            improve next.
          </p>
        </div>

        <select
          value={period}
          onChange={(event) => setPeriod(event.target.value)}
        >
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 90 days</option>
          <option value="all">All time</option>
        </select>
      </div>

      <div className="coach-metric-grid">
        <MetricCard
          title="Average Score"
          value={`${overview?.averageScore ?? 0}%`}
          description="Across completed interviews"
        />

        <MetricCard
          title="Completed Interviews"
          value={overview?.totalCompletedInterviews ?? 0}
          description="Completed mock sessions"
        />

        <MetricCard
          title="Score Change"
          value={`${(overview?.scoreChange ?? 0) > 0 ? "+" : ""}${overview?.scoreChange ?? 0}`}
          description="First to latest interview"
        />

        <MetricCard
          title="Latest Score"
          value={`${overview?.latestScore ?? 0}%`}
          description="Most recent completed interview"
        />
      </div>

      <section className="coach-panel">
        <h2>Performance trend</h2>

        {overview?.scoreTrend?.length ? (
          <div style={{ width: "100%", height: 280 }}>
            <ResponsiveContainer>
              <BarChart data={overview.scoreTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="date"
                  tickFormatter={(value) =>
                    new Date(value).toLocaleDateString()
                  }
                />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="score" name="Score" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p>Complete a mock interview to see your performance trend.</p>
        )}
      </section>

      <section className="coach-panel">
        <h2>Performance breakdown</h2>

        {Object.entries(overview?.scoreBreakdown || {}).map(
          ([key, value]) => (
            <div className="coach-score-row" key={key}>
              <span>
                {key.replace(/([A-Z])/g, " $1")}
              </span>
              <strong>{value}%</strong>
              <div className="coach-progress">
                <div style={{ width: `${value}%` }} />
              </div>
            </div>
          )
        )}
      </section>

      <section className="coach-panel">
        <h2>Skill performance</h2>

        {skills.length ? (
          skills.map((item) => (
            <div className="coach-skill-row" key={item.skill}>
              <div>
                <strong>{item.skill}</strong>
                <small>
                  {item.questionCount} evaluated answers
                </small>
              </div>
              <strong>{item.averageScore}%</strong>
              <span>{item.level.replaceAll("_", " ")}</span>
            </div>
          ))
        ) : (
          <p>No skill performance data available yet.</p>
        )}
      </section>

      <section className="coach-panel">
        <h2>Recommended study topics</h2>

        {recommendations.length ? (
          recommendations.map((item, index) => (
            <div className="coach-recommendation" key={index}>
              <div>
                <strong>{item.topic}</strong>
                <p>{item.reason}</p>
                <small>Skill: {item.skill}</small>
              </div>
              <span>{item.priority}</span>
            </div>
          ))
        ) : (
          <p>
            No recurring improvement topics yet. Complete more mock
            interviews to build your recommendations.
          </p>
        )}
      </section>

      <section className="coach-panel">
        <h2>Recent mock interviews</h2>

        {history.length ? (
          history.map((item) => (
            <div className="coach-history-row" key={item._id}>
              <div>
                <strong>{item.title}</strong>
                <small>{item.role}</small>
              </div>

              <span>{item.status}</span>

              <strong>
                {item.report?.overallScore != null
                  ? `${item.report.overallScore}%`
                  : "Not scored"}
              </strong>
            </div>
          ))
        ) : (
          <p>No mock interview sessions found.</p>
        )}
      </section>
    </div>
  );
}
