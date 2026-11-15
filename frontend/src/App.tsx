import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

const Landing = lazy(() => import('./pages/Landing'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
const ResetPassword = lazy(() => import('./pages/ResetPassword'));
const StudentDashboard = lazy(() => import('./pages/student/Dashboard'));
const StudentProfile = lazy(() => import('./pages/student/Profile'));
const SkillAnalysis = lazy(() => import('./pages/student/SkillAnalysis'));
const JobRecommendations = lazy(() => import('./pages/student/JobRecommendations'));
const DreamJobs = lazy(() => import('./pages/student/DreamJobs'));
const StudentDrives = lazy(() => import('./pages/student/Drives'));
const SkillGap = lazy(() => import('./pages/student/SkillGap'));
const Resume = lazy(() => import('./pages/student/Resume'));
const Settings = lazy(() => import('./pages/student/Settings'));
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'));
const Companies = lazy(() => import('./pages/admin/Companies'));
const JobRoles = lazy(() => import('./pages/admin/JobRoles'));
const Shortlist = lazy(() => import('./pages/admin/Shortlist'));
const Analytics = lazy(() => import('./pages/admin/Analytics'));
const Interviews = lazy(() => import('./pages/admin/Interviews'));
const Notifications = lazy(() => import('./pages/admin/Notifications'));
const Placements = lazy(() => import('./pages/admin/Placements'));
const AdminDrives = lazy(() => import('./pages/admin/Drives'));
const UserManagement = lazy(() => import('./pages/admin/UserManagement'));
const SkillTaxonomy = lazy(() => import('./pages/admin/SkillTaxonomy'));
const Courses = lazy(() => import('./pages/admin/Courses'));
const StudentNotifications = lazy(() => import('./pages/student/Notifications'));
const StudentInterviews = lazy(() => import('./pages/student/Interviews'));
const Stats = lazy(() => import('./pages/Stats'));

function RouteLoading() {
  return (
    <div className="page-container" role="status" aria-live="polite">
      <p className="loading-text"><span className="spinner" /> Loading page...</p>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Suspense fallback={<RouteLoading />}>
        <Routes>
          {/* Landing */}
          <Route path="/" element={<Landing />} />

          {/* Public */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Student */}
          <Route element={<ProtectedRoute requiredRole="student" />}>
            <Route path="/student/dashboard" element={<StudentDashboard />} />
            <Route path="/student/profile" element={<StudentProfile />} />
            <Route path="/student/skills" element={<SkillAnalysis />} />
            <Route path="/student/jobs" element={<JobRecommendations />} />
            <Route path="/student/dream-jobs" element={<DreamJobs />} />
            <Route path="/student/drives" element={<StudentDrives />} />
            <Route path="/student/jobs/:id/gap" element={<SkillGap />} />
            <Route path="/student/resume" element={<Resume />} />
            <Route path="/student/settings" element={<Settings />} />
            <Route path="/student/notifications" element={<StudentNotifications />} />
            <Route path="/student/interviews" element={<StudentInterviews />} />
            <Route path="/student/stats" element={<Stats />} />
          </Route>

          {/* Placement Officer + Admin */}
          <Route element={<ProtectedRoute requiredRole="placement_officer" />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/companies" element={<Companies />} />
            <Route path="/admin/jobs" element={<JobRoles />} />
            <Route path="/admin/shortlist" element={<Shortlist />} />
            <Route path="/admin/analytics" element={<Analytics />} />
            <Route path="/admin/courses" element={<Courses />} />
            <Route path="/admin/interviews" element={<Interviews />} />
            <Route path="/admin/notifications" element={<Notifications />} />
            <Route path="/admin/placements" element={<Placements />} />
            <Route path="/admin/drives" element={<AdminDrives />} />
            <Route path="/admin/stats" element={<Stats />} />
            <Route path="/admin/settings" element={<Settings />} />
          </Route>

          {/* Admin only */}
          <Route element={<ProtectedRoute requiredRole="admin" />}>
            <Route path="/admin/users" element={<UserManagement />} />
            <Route path="/admin/skills" element={<SkillTaxonomy />} />
          </Route>

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </AuthProvider>
  );
}

export default App;
