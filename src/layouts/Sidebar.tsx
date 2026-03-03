import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Role } from '../constants/roles';
import { 
  LayoutDashboard, 
  Calendar, 
  CheckSquare, 
  Users, 
  Map, 
  FileText, 
  Grid, 
  PlusCircle, 
  List,
  GraduationCap,
  LogOut
} from 'lucide-react';
import { cn } from '../utils/cn';

interface MenuItem {
  title: string;
  path: string;
  icon: any;
  roles: Role[];
}

const menuItems: MenuItem[] = [
  // Admin
  { title: 'Overview', path: '/admin/dashboard', icon: LayoutDashboard, roles: [Role.ADMIN] },
  { title: 'Event Approvals', path: '/admin/events', icon: CheckSquare, roles: [Role.ADMIN] },
  { title: 'Club Approvals', path: '/admin/clubs', icon: Users, roles: [Role.ADMIN] },
  { title: 'Exam Management', path: '/admin/exams', icon: FileText, roles: [Role.ADMIN] },
  
  // Seating Manager
  { title: 'Exam Seating', path: '/seating/dashboard', icon: LayoutDashboard, roles: [Role.SEATING_MANAGER] },
  
  // Student
  { title: 'Dashboard', path: '/student/dashboard', icon: LayoutDashboard, roles: [Role.STUDENT] },
  { title: 'Hall Ticket', path: '/student/hall-ticket', icon: FileText, roles: [Role.STUDENT] },
  
  // Club Coordinator
  { title: 'Club Dashboard', path: '/club/dashboard', icon: LayoutDashboard, roles: [Role.CLUB_COORDINATOR] },
  { title: 'New Proposal', path: '/club/proposal', icon: PlusCircle, roles: [Role.CLUB_COORDINATOR] },
  { title: 'My Proposals', path: '/club/list', icon: List, roles: [Role.CLUB_COORDINATOR] },
  { title: 'Completed Events', path: '/club/completed', icon: CheckSquare, roles: [Role.CLUB_COORDINATOR] },

  // Faculty
  { title: 'Overview', path: '/faculty/dashboard', icon: LayoutDashboard, roles: [Role.FACULTY] },
  { title: 'Attendance', path: '/faculty/attendance', icon: Users, roles: [Role.FACULTY] },
  { title: 'Student Marks', path: '/faculty/marks', icon: FileText, roles: [Role.FACULTY] },

  // Shared
  { title: 'Academic Calendar', path: '/calendar', icon: Calendar, roles: [Role.ADMIN, Role.SEATING_MANAGER, Role.STUDENT, Role.CLUB_COORDINATOR, Role.FACULTY] },
];

export function Sidebar() {
  const { role, logout } = useAuth();
  const navigate = useNavigate();

  const filteredItems = menuItems.filter(item => role && item.roles.includes(role));

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="w-64 bg-white border-r border-stone-100 flex flex-col shrink-0">
      <div className="h-16 flex items-center gap-3 px-8">
        <h1 className="text-xl font-black text-stone-900 tracking-tight">AcadLogix</h1>
      </div>
      
      <nav className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
        {filteredItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group font-bold text-sm",
              isActive 
                ? "bg-stone-900 text-white shadow-lg shadow-stone-200" 
                : "text-stone-400 hover:bg-stone-50 hover:text-stone-900"
            )}
          >
            <item.icon size={18} />
            <span>{item.title}</span>
          </NavLink>
        ))}
      </nav>
      
      <div className="p-4 border-t border-stone-50">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-stone-400 hover:text-red-500 hover:bg-red-50 transition-all duration-200 font-bold text-sm"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
