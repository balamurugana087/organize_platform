import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { MainLayout } from './layouts/MainLayout';
import { Role } from './constants/roles';

// Pages
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminEventsPage from './pages/admin/AdminEventsPage';
import AdminClubsPage from './pages/admin/AdminClubsPage';
import AdminExamsPage from './pages/admin/AdminExamsPage';
import AdminCalendarPage from './pages/admin/AdminCalendarPage';
import SeatingDashboard from './pages/seating/SeatingDashboard';
import SeatingUploadPage from './pages/seating/SeatingUploadPage';
import SeatingGeneratePage from './pages/seating/SeatingGeneratePage';
import StudentDashboard from './pages/student/StudentDashboard';
import HallTicketPage from './pages/student/HallTicketPage';
import ClubDashboard from './pages/club/ClubDashboard';
import ClubProposalPage from './pages/club/ClubProposalPage';
import ClubListPage from './pages/club/ClubListPage';
import ClubCompletedEventsPage from './pages/club/ClubCompletedEventsPage';
import FacultyDashboard from './pages/faculty/FacultyDashboard';
import FacultyAttendancePage from './pages/faculty/FacultyAttendancePage';
import FacultyMarksPage from './pages/faculty/FacultyMarksPage';
import AcademicCalendarPage from './pages/AcademicCalendarPage';
import ProfilePage from './pages/ProfilePage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          
          <Route path="/" element={
            <ProtectedRoute>
              <MainLayout>
                <DashboardRedirect />
              </MainLayout>
            </ProtectedRoute>
          } />

          {/* Admin Routes */}
          <Route path="/admin/*" element={
            <ProtectedRoute allowedRoles={[Role.ADMIN]}>
              <MainLayout>
                <Routes>
                  <Route path="dashboard" element={<AdminDashboard />} />
                  <Route path="events" element={<AdminEventsPage />} />
                  <Route path="clubs" element={<AdminClubsPage />} />
                  <Route path="exams" element={<AdminExamsPage />} />
                </Routes>
              </MainLayout>
            </ProtectedRoute>
          } />

          {/* Seating Manager Routes */}
          <Route path="/seating/*" element={
            <ProtectedRoute allowedRoles={[Role.SEATING_MANAGER]}>
              <MainLayout>
                <Routes>
                  <Route path="dashboard" element={<SeatingDashboard />} />
                </Routes>
              </MainLayout>
            </ProtectedRoute>
          } />

          {/* Student Routes */}
          <Route path="/student/*" element={
            <ProtectedRoute allowedRoles={[Role.STUDENT]}>
              <MainLayout>
                <Routes>
                  <Route path="dashboard" element={<StudentDashboard />} />
                  <Route path="hall-ticket" element={<HallTicketPage />} />
                </Routes>
              </MainLayout>
            </ProtectedRoute>
          } />

          {/* Club Routes */}
          <Route path="/club/*" element={
            <ProtectedRoute allowedRoles={[Role.CLUB_COORDINATOR]}>
              <MainLayout>
                <Routes>
                  <Route path="dashboard" element={<ClubDashboard />} />
                  <Route path="proposal" element={<ClubProposalPage />} />
                  <Route path="list" element={<ClubListPage />} />
                  <Route path="completed" element={<ClubCompletedEventsPage />} />
                </Routes>
              </MainLayout>
            </ProtectedRoute>
          } />

          {/* Faculty Routes */}
          <Route path="/faculty/*" element={
            <ProtectedRoute allowedRoles={[Role.FACULTY]}>
              <MainLayout>
                <Routes>
                  <Route path="dashboard" element={<FacultyDashboard />} />
                  <Route path="attendance" element={<FacultyAttendancePage />} />
                  <Route path="marks" element={<FacultyMarksPage />} />
                </Routes>
              </MainLayout>
            </ProtectedRoute>
          } />

          {/* Shared Routes */}
          <Route path="/calendar" element={
            <ProtectedRoute>
              <MainLayout>
                <AcademicCalendarPage />
              </MainLayout>
            </ProtectedRoute>
          } />

          <Route path="/profile" element={
            <ProtectedRoute>
              <MainLayout>
                <ProfilePage />
              </MainLayout>
            </ProtectedRoute>
          } />

          <Route path="/unauthorized" element={<div className="flex items-center justify-center h-screen">Unauthorized Access</div>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

import { useAuth } from './context/AuthContext';

function DashboardRedirect() {
  const { role } = useAuth();
  
  switch (role) {
    case Role.ADMIN:
      return <Navigate to="/admin/dashboard" replace />;
    case Role.SEATING_MANAGER:
      return <Navigate to="/seating/dashboard" replace />;
    case Role.STUDENT:
      return <Navigate to="/student/dashboard" replace />;
    case Role.CLUB_COORDINATOR:
      return <Navigate to="/club/dashboard" replace />;
    case Role.FACULTY:
      return <Navigate to="/faculty/dashboard" replace />;
    default:
      return <Navigate to="/login" replace />;
  }
}
