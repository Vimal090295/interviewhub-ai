
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import LoginPage from "./features/auth/LoginPage";
import RegisterPage from "./features/auth/RegisterPage";

import DashboardPage from "./pages/DashboardPage";
import ProtectedRoute from "./components/ProtectedRoute";
import MainLayout from "./components/layout/MainLayout";

import FeaturePlaceholderPage from "./pages/FeaturePlaceholderPage";
import ApplicationsPage from "./pages/ApplicationsPage";
import ResumesPage from "./pages/ResumesPage";
import InterviewPrepPage from "./pages/InterviewPrepPage";
import CoachDashboardPage from "./pages/CoachDashboardPage";
import StudyPlansPage from "./pages/StudyPlansPage";
import AIAssistantPage from "./pages/AIAssistantPage";
import SettingsPage from "./pages/SettingsPage";
import CareerWorkflowPage from "./pages/CareerWorkflowPage";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected application routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route
              path="/dashboard"
              element={<DashboardPage />}
            />
            <Route path="/applications" element={<ApplicationsPage />} />
<Route path="/resumes" element={<ResumesPage  />} />
<Route path="/interviews" element={<InterviewPrepPage  />} />
<Route path="/coach" element={<CoachDashboardPage />} />
<Route path="/study-plans" element={<StudyPlansPage />} />
<Route
  path="/career-workflows"
  element={<CareerWorkflowPage />}
/>
<Route path="/ai-assistant" element={<AIAssistantPage />} />
<Route path="/settings" element={<SettingsPage  />} />
          </Route>
        </Route>

        <Route
          path="/"
          element={<Navigate to="/dashboard" replace />}
        />

        <Route
          path="*"
          element={<Navigate to="/dashboard" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
