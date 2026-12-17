
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

import { useGetMeQuery } from "../features/auth/authApi";
import { logout, setUser } from "../features/auth/authSlice";

const ProtectedRoute = () => {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.auth.token);

  const { data, isLoading, isError } = useGetMeQuery(undefined, {
    skip: !token,
  });

  useEffect(() => {
    if (data?.data) {
      dispatch(setUser(data.data));
    }

    if (isError) {
      localStorage.removeItem("token");
      dispatch(logout());
    }
  }, [data, isError, dispatch]);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (isLoading) {
    return <p>Checking your session...</p>;
  }

  if (isError) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
