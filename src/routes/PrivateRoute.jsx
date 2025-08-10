import { Navigate, Outlet } from "react-router";
import Nav from "../components/common/Nav";
import useAuth from "../hooks/useAuth";
import ProfileProvider from "../Provider/ProfileProvider";

export default function PrivateRoute() {
  const { auth } = useAuth();
  return (
    <div>
      {auth?.user ? (
        <ProfileProvider>
          <div>
            <Nav />
            <Outlet />
          </div>
        </ProfileProvider>
      ) : (
        <Navigate to="/login" />
      )}
    </div>
  );
}
