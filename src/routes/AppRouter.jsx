import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "../modules/Auth/login";
import Dashboard from "../modules/Dashboard/dashboard";
import Users from "../modules/Users/users";

import PrivateRoute from "./PrivateRoute";
import RoleRoute from "./RoleRoute"

import MainLayout from "../layout/MainLayout";

const AppRouter = () => {

  return (
    <Routes>

      <Route
        path="/login"
        element={<Login />}
      />

      <Route element={<PrivateRoute />}>

        <Route element={<MainLayout />}>

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/users"
            element={
              <RoleRoute roles={["Admin"]}>
                <Users />
              </RoleRoute>
            }
          />

        </Route>

      </Route>

      <Route
        path="*"
        element={
          <Navigate to="/login" />
        }
      />

    </Routes>
  );
};

export default AppRouter;