
import {
  Plus,
  FileUp,
  BookOpen,
  MessageSquare,
} from "lucide-react";

import { Link } from "react-router-dom";

const actions = [
  {
    title: "Add Application",
    description: "Track a new job opportunity",
    icon: Plus,
    path: "/applications",
  },
  {
    title: "Analyze Resume",
    description: "Get AI-powered resume insights",
    icon: FileUp,
    path: "/resumes",
  },
  {
    title: "Prepare Interview",
    description: "Practice interview questions",
    icon: BookOpen,
    path: "/interviews",
  },
  {
    title: "Ask AI Assistant",
    description: "Get career guidance",
    icon: MessageSquare,
    path: "/ai-assistant",
  },
];

const QuickActions = () => {
  return (
    <section className="dashboard-card">
      <div className="section-heading">
        <div>
          <h3>Quick Actions</h3>
          <p>Continue your career journey</p>
        </div>
      </div>

      <div className="quick-actions-grid">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              to={action.path}
              className="quick-action"
              key={action.title}
            >
              <div className="quick-action-icon">
                <Icon size={20} />
              </div>

              <div>
                <strong>{action.title}</strong>
                <span>{action.description}</span>
              </div>

              <span className="quick-action-arrow">→</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default QuickActions;
