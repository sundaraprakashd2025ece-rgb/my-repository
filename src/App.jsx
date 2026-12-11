
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Resources from "./pages/Resources";
import Employees from "./pages/Employees";
import Allocations from "./pages/Allocations";
import Requests from "./pages/Requests";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import ErrorBoundary from "./pages/ErrorBoundary";
import MainLayout from "./layouts/MainLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login Page */}
        <Route path="/" element={<Login />} />

        {/* Common Layout */}
        <Route element={<MainLayout />}>

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/resources"
            element={<Resources />}
          />

          <Route
            path="/employees"
            element={<Employees />}
          />

          <Route
            path="/allocations"
            element={<Allocations />}
          />

          <Route
            path="/requests"
            element={<Requests />}
          />

          <Route
            path="/reports"
            element={<Reports />}
          />

          <Route
            path="/settings"
            element={<Settings />}
          />

        </Route>

        <Route
          path="*"
          element={<Navigate to="/" />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
