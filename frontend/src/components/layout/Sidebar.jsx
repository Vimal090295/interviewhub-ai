
import {
  LayoutDashboard,
  BriefcaseBusiness,
  FileText,
  CalendarDays,
  GraduationCap,
  BookOpenCheck,
  Bot,
  Settings,
  LogOut,
  X,
  ListChecks,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const navigation = [
  {
    label: "Overview",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Job Applications",
    path: "/applications",
    icon: BriefcaseBusiness,
  },
  {
    label: "Resume Intelligence",
    path: "/resumes",
    icon: FileText,
  },
  {
    label: "Interview Preparation",
    path: "/interviews",
    icon: CalendarDays,
  },
  {
    label: "AI Interview Coach",
    path: "/coach",
    icon: GraduationCap,
  },
  {
    label: "Study Plans",
    path: "/study-plans",
    icon: BookOpenCheck,
  },
  {
    label: "Career Workflow",
    path: "/career-workflows",
    icon: ListChecks,
  },
  {
    label: "AI Assistant",
    path: "/ai-assistant",
    icon: Bot,
  },
];

const Sidebar = ({ open, onClose, onLogout }) => {
  return (
    <>
      {open && (
        <button
          className="sidebar-overlay"
          onClick={onClose}
          aria-label="Close navigation"
        />
      )}

      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-logo">IH</div>

          <div>
            <strong>InterviewHub</strong>
            <span>AI Career Platform</span>
          </div>

          <button
            className="mobile-close"
            onClick={onClose}
            aria-label="Close navigation"
          >
            <X size={19} />
          </button>
        </div>

        <p className="nav-heading">WORKSPACE</p>

        <nav className="sidebar-nav">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/dashboard"}
                className={({ isActive }) =>
                  `nav-item ${isActive ? "active" : ""}`
                }
                onClick={onClose}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <NavLink to="/settings" className="nav-item">
            <Settings size={19} />
            <span>Settings</span>
          </NavLink>

          <button className="nav-item logout-link" onClick={onLogout}>
            <LogOut size={19} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
