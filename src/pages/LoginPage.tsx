import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Role } from '../constants/roles';
import { Button, Card } from '../components/UI';
import { GraduationCap, ShieldCheck, User, Users } from 'lucide-react';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  const handleLogin = (role: Role) => {
    if (!email) {
      alert('Please enter an email');
      return;
    }
    login(email, role);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500 rounded-2xl text-white shadow-lg mb-4">
            <GraduationCap size={32} />
          </div>
          <h1 className="text-3xl font-bold text-stone-900 tracking-tight">AcadLogix</h1>
          <p className="text-stone-500">Academic Logistics Management System</p>
        </div>

        <Card className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-stone-700">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@university.edu"
              className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
            />
          </div>

          <div className="space-y-4">
            <p className="text-xs font-semibold text-stone-400 uppercase tracking-widest text-center">Select Role to Login</p>
            <div className="grid grid-cols-2 gap-3">
              <Button 
                variant="outline" 
                onClick={() => handleLogin(Role.ADMIN)}
                className="flex flex-col gap-2 h-auto py-4"
              >
                <ShieldCheck size={20} className="text-emerald-600" />
                <span>Admin</span>
              </Button>
              <Button 
                variant="outline" 
                onClick={() => handleLogin(Role.SEATING_MANAGER)}
                className="flex flex-col gap-2 h-auto py-4"
              >
                <Users size={20} className="text-blue-600" />
                <span>Manager</span>
              </Button>
              <Button 
                variant="outline" 
                onClick={() => handleLogin(Role.STUDENT)}
                className="flex flex-col gap-2 h-auto py-4"
              >
                <User size={20} className="text-amber-600" />
                <span>Student</span>
              </Button>
              <Button 
                variant="outline" 
                onClick={() => handleLogin(Role.CLUB_COORDINATOR)}
                className="flex flex-col gap-2 h-auto py-4"
              >
                <Users size={20} className="text-purple-600" />
                <span>Club Coord</span>
              </Button>
            </div>
          </div>
        </Card>

        <p className="text-center text-sm text-stone-400">
          &copy; 2024 AcadLogix Systems. All rights reserved.
        </p>
      </div>
    </div>
  );
}
