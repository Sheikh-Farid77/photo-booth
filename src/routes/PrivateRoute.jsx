import { Navigate, Outlet } from "react-router";
import Nav from "../components/common/Nav";
import useAuth from "../hooks/useAuth";

export default function PrivateRoute() {
  const { auth } = useAuth();
  return (
    <div>
      {auth?.user ? (
        <div>
          <Nav />
          <Outlet />
        </div>
      ) : (
        <Navigate to="/login" />
      )}
    </div>
  );
}
