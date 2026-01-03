import * as React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useUserAuth } from "@/context/userAuthContext";

interface IProtectedRoutesProps {}

const ProtectedRoutes: React.FunctionComponent<IProtectedRoutesProps> = () => {
  const { user, loading } = useUserAuth();
  const location = useLocation();

  if (loading) {
    return <div>...Loading</div>;
  }

  return user ? (
    <Outlet />
  ) : (
    <Navigate to="/login" state={{ from: location }} />
  );
};

export default ProtectedRoutes;
