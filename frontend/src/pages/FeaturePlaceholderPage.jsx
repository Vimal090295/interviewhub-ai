
import { useLocation } from "react-router-dom";

const pageDetails = {
  "/applications": {
    title: "Job Applications",
    description: "Track and manage your job opportunities.",
  },
  "/resumes": {
    title: "Resume Intelligence",
    description: "Upload, analyze and improve your resume with AI.",
  },
  "/interviews": {
    title: "Interview Preparation",
    description: "Prepare for interviews and track your progress.",
  },
  "/ai-assistant": {
    title: "AI Assistant",
    description: "Your personal career intelligence assistant.",
  },
  "/settings": {
    title: "Settings",
    description: "Manage your account and preferences.",
  },
};

const FeaturePlaceholderPage = () => {
  const { pathname } = useLocation();
  const page = pageDetails[pathname];

  return (
    <section className="dashboard-card placeholder-page">
      <h2>{page?.title || "Coming soon"}</h2>
      <p>
        {page?.description ||
          "This feature will be implemented in an upcoming task."}
      </p>
      <span>Feature implementation is pending.</span>
    </section>
  );
};

export default FeaturePlaceholderPage;
