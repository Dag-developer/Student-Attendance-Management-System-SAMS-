import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/auth/Login";
import AdminDashboard from "../pages/admin/Dashboard";
import TeacherDashboard from "../pages/teacher/Dashboard";
import StudentDashboard from "../pages/student/Dashboard";
import DashboardLayout from "../layouts/DashboardLayout";
import NotFound from "../pages/NotFound";
import Students from "../pages/admin/Students";
import Attendance from "../pages/admin/Attendance";
import Teachers from "../pages/admin/Teachers";
import Courses from "../pages/admin/Courses";
import Reports from "../pages/admin/Reports";
import Notifications from "../pages/admin/Notifications";
import Settings from "../pages/admin/Settings";
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />

      <Route
        path="/admin/dashboard"
        element={
          <DashboardLayout>
            <AdminDashboard />
          </DashboardLayout>
        }
      />

      <Route
        path="/teacher/dashboard"
        element={
          <DashboardLayout>
            <TeacherDashboard />
          </DashboardLayout>
        }
      />

      <Route
        path="/student/dashboard"
        element={
          <DashboardLayout>
            <StudentDashboard />
          </DashboardLayout>
        }
      />
      <Route
  path="/admin/students"
  element={
    <DashboardLayout>
      <Students />
    </DashboardLayout>
  }
/>
<Route
  path="/admin/attendance"
  element={
    <DashboardLayout>
      <Attendance />
    </DashboardLayout>
  }
/>
<Route
  path="/admin/teachers"
  element={
    <DashboardLayout>
      <Teachers />
    </DashboardLayout>
  }
/>
<Route
  path="/admin/courses"
  element={
    <DashboardLayout>
      <Courses />
    </DashboardLayout>
  }
/>
<Route
  path="/admin/reports"
  element={
    <DashboardLayout>
      <Reports />
    </DashboardLayout>
  }
/>
<Route
  path="/admin/notifications"
  element={
    <DashboardLayout>
      <Notifications />
    </DashboardLayout>
  }
/>
<Route
  path="/admin/settings"
  element={
    <DashboardLayout>
      <Settings />
    </DashboardLayout>
  }
/>


      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;