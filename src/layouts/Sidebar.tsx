<<<<<<< HEAD
import { NavLink, useNavigate } from 'react-router-dom';
=======
import { NavLink } from 'react-router-dom';
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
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
<<<<<<< HEAD
  GraduationCap,
  LogOut
=======
  GraduationCap
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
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
<<<<<<< HEAD
  { title: 'Club Approvals', path: '/admin/clubs', icon: Users, roles: [Role.ADMIN] },
  { title: 'Exam Management', path: '/admin/exams', icon: FileText, roles: [Role.ADMIN] },
  
  // Seating Manager
  { title: 'Exam Seating', path: '/seating/dashboard', icon: LayoutDashboard, roles: [Role.SEATING_MANAGER] },
  
  // Student
  { title: 'Dashboard', path: '/student/dashboard', icon: LayoutDashboard, roles: [Role.STUDENT] },
  { title: 'Hall Ticket', path: '/student/hall-ticket', icon: FileText, roles: [Role.STUDENT] },
=======
  { title: 'Academic Calendar', path: '/admin/calendar', icon: Calendar, roles: [Role.ADMIN] },
  
  // Seating Manager
  { title: 'Seating Dashboard', path: '/seating/dashboard', icon: LayoutDashboard, roles: [Role.SEATING_MANAGER] },
  { title: 'Data Upload', path: '/seating/upload', icon: FileText, roles: [Role.SEATING_MANAGER] },
  { title: 'Generate Seating', path: '/seating/generate', icon: Grid, roles: [Role.SEATING_MANAGER] },
  
  // Student
  { title: 'My Schedule', path: '/student/schedule', icon: Calendar, roles: [Role.STUDENT] },
  { title: 'My Seat', path: '/student/seat', icon: Map, roles: [Role.STUDENT] },
  { title: 'Events', path: '/student/events', icon: List, roles: [Role.STUDENT] },
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
  
  // Club Coordinator
  { title: 'Club Dashboard', path: '/club/dashboard', icon: LayoutDashboard, roles: [Role.CLUB_COORDINATOR] },
  { title: 'New Proposal', path: '/club/proposal', icon: PlusCircle, roles: [Role.CLUB_COORDINATOR] },
  { title: 'My Proposals', path: '/club/list', icon: List, roles: [Role.CLUB_COORDINATOR] },
<<<<<<< HEAD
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
=======

  // Shared
  { title: 'Mind Map', path: '/mind-map', icon: Map, roles: [Role.ADMIN, Role.SEATING_MANAGER, Role.STUDENT, Role.CLUB_COORDINATOR] },
];

export function Sidebar() {
  const { role } = useAuth();

  const filteredItems = menuItems.filter(item => role && item.roles.includes(role));

  return (
    <aside className="w-64 bg-stone-900 text-stone-300 flex flex-col shrink-0">
      <div className="h-16 flex items-center gap-3 px-6 border-b border-stone-800">
        <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold">
          AL
        </div>
        <h1 className="text-lg font-bold text-white tracking-tight">AcadLogix</h1>
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
      </div>
      
      <nav className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
        {filteredItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
<<<<<<< HEAD
              "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group font-bold text-sm",
              isActive 
                ? "bg-stone-900 text-white shadow-lg shadow-stone-200" 
                : "text-stone-400 hover:bg-stone-50 hover:text-stone-900"
            )}
          >
            <item.icon size={18} />
=======
              "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
              isActive 
                ? "bg-emerald-500/10 text-emerald-400 font-medium" 
                : "hover:bg-stone-800 hover:text-white"
            )}
          >
            <item.icon size={20} className={cn(
              "transition-colors",
              "group-hover:text-emerald-400"
            )} />
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
            <span>{item.title}</span>
          </NavLink>
        ))}
      </nav>
      
<<<<<<< HEAD
      <div className="p-4 border-t border-stone-50">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-stone-400 hover:text-red-500 hover:bg-red-50 transition-all duration-200 font-bold text-sm"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
=======
      <div className="p-4 border-t border-stone-800">
        <div className="bg-stone-800/50 rounded-xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500">
            <GraduationCap size={20} />
          </div>
          <div>
            <p className="text-xs font-semibold text-white uppercase tracking-wider">System Status</p>
            <p className="text-[10px] text-emerald-500 font-medium">Operational</p>
          </div>
        </div>
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
      </div>
    </aside>
  );
}
