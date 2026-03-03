import { useAuth } from '../context/AuthContext';
import { LogOut, User as UserIcon, Bell } from 'lucide-react';
<<<<<<< HEAD
import { Link } from 'react-router-dom';
=======
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef

export function Navbar() {
  const { user, logout } = useAuth();

<<<<<<< HEAD
  const getPortalName = () => {
    if (!user) return 'Portal';
    return user.role.replace('_', ' ') + ' Portal';
  };

  return (
    <header className="h-16 bg-white border-b border-stone-200 flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center gap-4">
        <h2 className="text-sm font-bold text-stone-400 uppercase tracking-widest">
          {getPortalName()}
=======
  return (
    <header className="h-16 bg-white border-b border-stone-200 flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-semibold text-stone-800">
          Dashboard
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
        </h2>
      </div>
      
      <div className="flex items-center gap-6">
        <button className="text-stone-500 hover:text-stone-800 transition-colors relative">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-500 rounded-full border-2 border-white"></span>
        </button>
        
<<<<<<< HEAD
        <Link to="/profile" className="flex items-center gap-3 border-l border-stone-200 pl-6 group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-stone-900 leading-none group-hover:text-emerald-600 transition-colors">{user?.name}</p>
            <p className="text-[10px] text-stone-400 font-medium">{user?.email || 'student@university.edu'}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-600 border border-stone-200 group-hover:border-emerald-500 group-hover:bg-emerald-50 transition-all">
            <UserIcon size={20} />
          </div>
        </Link>
=======
        <div className="flex items-center gap-3 border-l border-stone-200 pl-6">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-stone-900">{user?.name}</p>
            <p className="text-xs text-stone-500 capitalize">{user?.role.replace('_', ' ').toLowerCase()}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-600 border border-stone-200">
            <UserIcon size={20} />
          </div>
          <button 
            onClick={logout}
            className="p-2 text-stone-400 hover:text-red-600 transition-colors"
            title="Logout"
          >
            <LogOut size={20} />
          </button>
        </div>
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
      </div>
    </header>
  );
}
