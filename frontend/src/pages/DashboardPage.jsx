
import { useSelector } from "react-redux";

const DashboardPage = () => {
  const user = useSelector((state) => state.auth.user);

  return (
    <div className="dashboard-container">
      <h1>InterviewHub AI Dashboard</h1>

      <p>
        Welcome, {user?.name || "User"}!
      </p>

      <p>
        Your career intelligence workspace is ready.
      </p>
    </div>
  );
};

export default DashboardPage;
