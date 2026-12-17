
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

import { applicationChartData } from "../data/dashboardData";

const ApplicationChart = () => {
  return (
    <section className="dashboard-card chart-card">
      <div className="section-heading">
        <div>
          <h3>Application Activity</h3>
          <p>Track your job search progress</p>
        </div>

        <span className="period-label">Last 6 months</span>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={applicationChartData}
            margin={{ top: 10, right: 8, left: -18, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#E9EDF5"
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#778198", fontSize: 12 }}
            />

            <YAxis
              allowDecimals={false}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#778198", fontSize: 12 }}
            />

            <Tooltip />

            <Legend />

            <Bar
              dataKey="applied"
              name="Applications"
              fill="#4F46E5"
              radius={[4, 4, 0, 0]}
            />

            <Bar
              dataKey="interviews"
              name="Interviews"
              fill="#0EA5E9"
              radius={[4, 4, 0, 0]}
            />

            <Bar
              dataKey="offers"
              name="Offers"
              fill="#10B981"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

export default ApplicationChart;
