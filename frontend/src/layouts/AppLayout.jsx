
import { useDispatch } from "react-redux";
import { useNavigate, Outlet } from "react-router-dom";

import { logout } from "../features/auth/authSlice";
import { authApi } from "../features/auth/authApi";

const AppLayout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");

    dispatch(logout());

    // Clear cached authentication API data
    dispatch(authApi.util.resetApiState());

    navigate("/login", { replace: true });
  };

  return (
    <div>
      <header className="app-header">
        <h2>InterviewHub AI</h2>

        <button onClick={handleLogout}>
          Logout
        </button>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
