
import {
  BriefcaseBusiness,
  CalendarCheck,
  Trophy,
  Clock3,
} from "lucide-react";

import PageHeader from "../components/common/PageHeader";
import StatCard from "../components/common/StatCard";

import ApplicationChart from "../features/dashboard/components/ApplicationChart";
import UpcomingInterviews from "../features/dashboard/components/UpcomingInterviews";
import RecentApplications from "../features/dashboard/components/RecentApplications";
import QuickActions from "../features/dashboard/components/QuickActions";

import { dashboardStats } from "../features/dashboard/data/dashboardData";

const icons = {
  applications: BriefcaseBusiness,
  interviews: CalendarCheck,
  offers: Trophy,
  progress: Clock3,
};

const DashboardPage = () => {
  return (
    <div className="dashboard-page">
      <PageHeader
        title="Dashboard"
        description="Here's an overview of your job search journey."
      >
        <span className="dashboard-date">
          {new Date().toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </span>
      </PageHeader>

      <section className="stats-grid">
        {dashboardStats.map((stat) => (
          <StatCard
            key={stat.type}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            description={stat.description}
            trend={stat.trend}
            icon={icons[stat.type]}
          />
        ))}
      </section>

      <section className="dashboard-primary-grid">
        <ApplicationChart />
        <UpcomingInterviews />
      </section>

      <section className="dashboard-secondary-grid">
        <RecentApplications />
        <QuickActions />
      </section>
    </div>
  );
};

export default DashboardPage;
