import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import DashboardLayout from "./components/layout/DashboardLayout";
import PublicLayout from "./components/layout/PublicLayout";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import Dashboard from "./pages/dashboard/Dashboard";
import Profile from "./pages/profile/Profile";
import DepartmentsPage from "./pages/departments/DepartmentsPage";
import CoursesPage from "./pages/courses/CoursesPage";
import SubjectsPage from "./pages/subjects/SubjectsPage";
import FacultyPage from "./pages/faculty/FacultyPage";
import StudentsPage from "./pages/students/StudentsPage";
import AttendancePage from "./pages/attendance/AttendancePage";
import ExamsPage from "./pages/exams/ExamsPage";
import ExamResultsPage from "./pages/examResults/ExamResultsPage";
import FeeStructuresPage from "./pages/feeStructures/FeeStructuresPage";
import StudentFeesPage from "./pages/studentFees/StudentFeesPage";
import TimetablesPage from "./pages/timetables/TimetablesPage";
import MyTimetable from "./pages/my/MyTimetable";
import MyResults from "./pages/my/MyResults";
import MyFees from "./pages/my/MyFees";
import MyAttendance from "./pages/my/MyAttendance";
import MyReport from "./pages/my/MyReport";
import AnnouncementsPage from "./pages/announcements/AnnouncementsPage";
import Home from "./pages/public/Home";
import About from "./pages/public/About";

import { ROLES } from "./constants";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <Routes>
            {/* Public website — no login required */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
            </Route>

            <Route element={<ProtectedRoute />}>
              <Route element={<DashboardLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/announcements" element={<AnnouncementsPage />} />

                <Route element={<ProtectedRoute roles={[ROLES.ADMIN]} />}>
                  <Route path="/departments" element={<DepartmentsPage />} />
                  <Route path="/courses" element={<CoursesPage />} />
                  <Route path="/subjects" element={<SubjectsPage />} />
                  <Route path="/faculty" element={<FacultyPage />} />
                  <Route path="/students" element={<StudentsPage />} />
                  <Route path="/fee-structures" element={<FeeStructuresPage />} />
                  <Route path="/student-fees" element={<StudentFeesPage />} />
                  <Route path="/timetables" element={<TimetablesPage />} />
                </Route>

                <Route element={<ProtectedRoute roles={[ROLES.ADMIN, ROLES.FACULTY]} />}>
                  <Route path="/attendance" element={<AttendancePage />} />
                  <Route path="/exams" element={<ExamsPage />} />
                  <Route path="/exam-results" element={<ExamResultsPage />} />
                </Route>

                <Route element={<ProtectedRoute roles={[ROLES.FACULTY, ROLES.STUDENT]} />}>
                  <Route path="/my-timetable" element={<MyTimetable />} />
                </Route>

                <Route element={<ProtectedRoute roles={[ROLES.STUDENT]} />}>
                  <Route path="/my-attendance" element={<MyAttendance />} />
                  <Route path="/my-results" element={<MyResults />} />
                  <Route path="/my-report" element={<MyReport />} />
                  <Route path="/my-fees" element={<MyFees />} />
                </Route>
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
