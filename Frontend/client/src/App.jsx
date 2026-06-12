import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import CourseLearn from "./pages/CourseLearn";
import Jobs from "./pages/Jobs";
import Assignments from "./pages/Assignments";
import Profile from "./pages/Profile";
import TechnicalError from "./pages/TechnicalError";

import TrainerDashboard from "./pages/trainer/TrainerDashboard";
import TrainerStudents from "./pages/trainer/TrainerStudents";
import TrainerCourses from "./pages/trainer/TrainerCourses";
import TrainerAssignments from "./pages/trainer/TrainerAssignments";
import TrainerWorkspace from "./pages/trainer/TrainerWorkspace";

import AdminLogin from "./pages/admin/AdminLogin";
import AdminRegister from "./pages/admin/AdminRegister";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminTrainers from "./pages/admin/AdminTrainers";
import AdminStudents from "./pages/admin/AdminStudents";

import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";
import AdminRoleRoute from "./components/AdminRoleRoute";
import Chatey from "./components/Chatey";

function App() {
  return (
    <BrowserRouter>
      <Chatey />
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/register" element={<AdminRegister />} />

        {/* Student routes */}
        <Route
          path="/dashboard"
          element={
            <RoleRoute roles={["student"]}>
              <Dashboard />
            </RoleRoute>
          }
        />
        <Route
          path="/courses"
          element={
            <RoleRoute roles={["student"]}>
              <Courses />
            </RoleRoute>
          }
        />
        <Route
          path="/courses/:id/learn"
          element={
            <RoleRoute roles={["student"]}>
              <CourseLearn />
            </RoleRoute>
          }
        />
        <Route
          path="/assignments"
          element={
            <RoleRoute roles={["student"]}>
              <Assignments />
            </RoleRoute>
          }
        />
        <Route
          path="/jobs"
          element={
            <RoleRoute roles={["student"]}>
              <Jobs />
            </RoleRoute>
          }
        />
        <Route
          path="/technical-error"
          element={
            <ProtectedRoute>
              <TechnicalError />
            </ProtectedRoute>
          }
        />

        {/* Trainer routes */}
        <Route
          path="/trainer/dashboard"
          element={
            <RoleRoute roles={["trainer"]}>
              <TrainerDashboard />
            </RoleRoute>
          }
        />
        <Route
          path="/trainer/students"
          element={
            <RoleRoute roles={["trainer"]}>
              <TrainerStudents />
            </RoleRoute>
          }
        />
        <Route
          path="/trainer/courses"
          element={
            <RoleRoute roles={["trainer"]}>
              <TrainerCourses />
            </RoleRoute>
          }
        />
        <Route
          path="/trainer/assignments"
          element={
            <RoleRoute roles={["trainer"]}>
              <TrainerAssignments />
            </RoleRoute>
          }
        />
        <Route
          path="/trainer/workspace"
          element={
            <RoleRoute roles={["trainer"]}>
              <TrainerWorkspace />
            </RoleRoute>
          }
        />

        {/* Admin routes */}
        <Route
          path="/admin/dashboard"
          element={
            <AdminRoleRoute>
              <AdminDashboard />
            </AdminRoleRoute>
          }
        />
        <Route
          path="/admin/trainers"
          element={
            <AdminRoleRoute>
              <AdminTrainers />
            </AdminRoleRoute>
          }
        />
        <Route
          path="/admin/students"
          element={
            <AdminRoleRoute>
              <AdminStudents />
            </AdminRoleRoute>
          }
        />

        {/* Shared */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
