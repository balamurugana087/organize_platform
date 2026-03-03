import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { MainLayout } from './layouts/MainLayout';
import { Role } from './constants/roles';

// Pages
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import SeatingDashboard from './pages/seating/SeatingDashboard';
import StudentDashboard from './pages/student/StudentDashboard';
import ClubDashboard from './pages/club/ClubDashboard';
import MindMapPage from './pages/MindMapPage';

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
                  <Route path="events" element={<div className="p-8">Event Approvals Table (Coming Soon)</div>} />
                  <Route path="calendar" element={<div className="p-8">Academic Calendar View (Coming Soon)</div>} />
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
                  <Route path="upload" element={<div className="p-8">Data Upload (Coming Soon)</div>} />
                  <Route path="generate" element={<div className="p-8">Generate Seating (Coming Soon)</div>} />
                </Routes>
              </MainLayout>
            </ProtectedRoute>
          } />

          {/* Student Routes */}
          <Route path="/student/*" element={
            <ProtectedRoute allowedRoles={[Role.STUDENT]}>
              <MainLayout>
                <Routes>
                  <Route path="schedule" element={<StudentDashboard />} />
                  <Route path="seat" element={<div className="p-8">My Seat View (Coming Soon)</div>} />
                  <Route path="events" element={<div className="p-8">Approved Events (Coming Soon)</div>} />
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
                  <Route path="proposal" element={<div className="p-8">New Proposal Form (Coming Soon)</div>} />
                  <Route path="list" element={<div className="p-8">My Proposals List (Coming Soon)</div>} />
                </Routes>
              </MainLayout>
            </ProtectedRoute>
          } />

          {/* Shared Routes */}
          <Route path="/mind-map" element={
            <ProtectedRoute>
              <MainLayout>
                <MindMapPage />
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
      return <Navigate to="/student/schedule" replace />;
    case Role.CLUB_COORDINATOR:
      return <Navigate to="/club/dashboard" replace />;
    default:
      return <Navigate to="/login" replace />;
  }
}
