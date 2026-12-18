import { Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./hooks/useAuth.js";
import DashboardLayout from "./components/layout/DashboardLayout.jsx";
import { GlobalSpinner, GlobalToast } from "./components/common/GlobalUI.jsx";

import LoginPage from "./pages/LoginPage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import AdminDashboardPage from "./pages/admin/AdminDashboardPage.jsx";
import AttendancePage from "./pages/admin/AttendancePage.jsx";
import DepartmentsPage from "./pages/admin/DepartmentsPage.jsx";
import EmployeesPage from "./pages/admin/EmployeesPage.jsx";
import LeavesPage from "./pages/admin/LeavesPage.jsx";
import TasksPage from "./pages/admin/TasksPage.jsx";
import LeavePage from "./pages/employee/LeavePage.jsx";
import MyTasksPage from "./pages/employee/MyTasksPage.jsx";
import ProfilePage from "./pages/employee/ProfilePage.jsx";
import SalaryPage from "./pages/employee/SalaryPage.jsx";

const adminLinks = [
  { to: "/admin", label: "Dashboard", end: true },
  { to: "/admin/employees", label: "Employees" },
  { to: "/admin/departments", label: "Departments" },
  { to: "/admin/leaves", label: "Leave requests" },
  { to: "/admin/attendance", label: "Attendance" },
  { to: "/admin/tasks", label: "Tasks" },
  { to: "/admin/settings", label: "Settings" },
];
const employeeLinks = [
  { to: "/employee", label: "Profile", end: true },
  { to: "/employee/tasks", label: "My tasks" },
  { to: "/employee/leaves", label: "Apply leave" },
  { to: "/employee/salary", label: "Salary" },
  { to: "/employee/settings", label: "Settings" },
];

function ProtectedRoute({ role, children }) {
  const { user, isLoading } = useAuth();
  if (isLoading) return <GlobalSpinner />;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== role)
    return <Navigate to={user.role === "admin" ? "/admin" : "/employee"} replace />;
  return children;
}

function HomeRedirect() {
  const { user, isLoading } = useAuth();
  if (isLoading) return null;
  return (
    <Navigate
      to={user ? (user.role === "admin" ? "/admin" : "/employee") : "/login"}
      replace
    />
  );
}

export default function App() {
  return (
    <>
      <GlobalSpinner />
      <GlobalToast />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <DashboardLayout links={adminLinks} />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboardPage />} />
            <Route path="employees" element={<EmployeesPage />} />
            <Route path="departments" element={<DepartmentsPage />} />
            <Route path="leaves" element={<LeavesPage />} />
            <Route path="attendance" element={<AttendancePage />} />
            <Route path="tasks" element={<TasksPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
          <Route
            path="/employee"
            element={
              <ProtectedRoute role="employee">
                <DashboardLayout links={employeeLinks} />
              </ProtectedRoute>
            }
          >
            <Route index element={<ProfilePage />} />
            <Route path="tasks" element={<MyTasksPage />} />
            <Route path="leaves" element={<LeavePage />} />
            <Route path="salary" element={<SalaryPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<HomeRedirect />} />
        </Routes>
      </Suspense>
    </>
  );
}
