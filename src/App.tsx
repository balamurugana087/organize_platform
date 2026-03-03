import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { MainLayout } from './layouts/MainLayout';
import { Role } from './constants/roles';

// Pages
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/admin/AdminDashboard';
<<<<<<< HEAD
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
=======
import SeatingDashboard from './pages/seating/SeatingDashboard';
import StudentDashboard from './pages/student/StudentDashboard';
import ClubDashboard from './pages/club/ClubDashboard';
import MindMapPage from './pages/MindMapPage';
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef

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
<<<<<<< HEAD
                  <Route path="events" element={<AdminEventsPage />} />
                  <Route path="clubs" element={<AdminClubsPage />} />
                  <Route path="exams" element={<AdminExamsPage />} />
=======
                  <Route path="events" element={<div className="p-8">Event Approvals Table (Coming Soon)</div>} />
                  <Route path="calendar" element={<div className="p-8">Academic Calendar View (Coming Soon)</div>} />
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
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
<<<<<<< HEAD
=======
                  <Route path="upload" element={<div className="p-8">Data Upload (Coming Soon)</div>} />
                  <Route path="generate" element={<div className="p-8">Generate Seating (Coming Soon)</div>} />
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
                </Routes>
              </MainLayout>
            </ProtectedRoute>
          } />

          {/* Student Routes */}
          <Route path="/student/*" element={
            <ProtectedRoute allowedRoles={[Role.STUDENT]}>
              <MainLayout>
                <Routes>
<<<<<<< HEAD
                  <Route path="dashboard" element={<StudentDashboard />} />
                  <Route path="hall-ticket" element={<HallTicketPage />} />
=======
                  <Route path="schedule" element={<StudentDashboard />} />
                  <Route path="seat" element={<div className="p-8">My Seat View (Coming Soon)</div>} />
                  <Route path="events" element={<div className="p-8">Approved Events (Coming Soon)</div>} />
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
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
<<<<<<< HEAD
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
=======
                  <Route path="proposal" element={<div className="p-8">New Proposal Form (Coming Soon)</div>} />
                  <Route path="list" element={<div className="p-8">My Proposals List (Coming Soon)</div>} />
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
                </Routes>
              </MainLayout>
            </ProtectedRoute>
          } />

          {/* Shared Routes */}
<<<<<<< HEAD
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
=======
          <Route path="/mind-map" element={
            <ProtectedRoute>
              <MainLayout>
                <MindMapPage />
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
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
<<<<<<< HEAD
      return <Navigate to="/student/dashboard" replace />;
    case Role.CLUB_COORDINATOR:
      return <Navigate to="/club/dashboard" replace />;
    case Role.FACULTY:
      return <Navigate to="/faculty/dashboard" replace />;
=======
      return <Navigate to="/student/schedule" replace />;
    case Role.CLUB_COORDINATOR:
      return <Navigate to="/club/dashboard" replace />;
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
    default:
      return <Navigate to="/login" replace />;
  }
}
