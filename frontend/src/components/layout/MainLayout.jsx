
import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import Sidebar from "./Sidebar";
import Header from "./Header";

import { logout } from "../../features/auth/authSlice";
import { authApi } from "../../features/auth/authApi";
import { careerWorkflowApi } from
  "../../features/careerWorkflows/careerWorkflowApi";
import { resumeApi } from "../../features/resumes/resumeApi";

const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");

    dispatch(logout());
    dispatch(authApi.util.resetApiState());
    dispatch(careerWorkflowApi.util.resetApiState());
    dispatch(resumeApi.util.resetApiState());

    navigate("/login", { replace: true });
  };

  return (
    <div className="app-layout">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
      />

      <div className="main-section">
        <Header
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
