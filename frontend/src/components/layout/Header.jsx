
import { Bell, Menu, Search } from "lucide-react";
import { useSelector } from "react-redux";

const Header = ({ onMenuClick }) => {
  const user = useSelector((state) => state.auth.user);

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "U";

  return (
    <header className="top-header">
      <button
        className="mobile-menu"
        onClick={onMenuClick}
        aria-label="Open navigation"
      >
        <Menu size={21} />
      </button>

      <div className="header-search">
        <Search size={18} />
        <input
          type="search"
          placeholder="Search your workspace..."
          aria-label="Search workspace"
        />
        <span className="search-shortcut">⌘ K</span>
      </div>

      <div className="header-actions">
        <button className="icon-button" aria-label="Notifications">
          <Bell size={19} />
        </button>

        <div className="profile-section">
          <div className="avatar">{initials}</div>

          <div className="profile-info">
            <strong>{user?.name || "User"}</strong>
            <span>Candidate</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
