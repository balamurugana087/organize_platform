<<<<<<< HEAD
import React, { useState } from 'react';
=======
import { useState } from 'react';
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Role } from '../constants/roles';
import { Button, Card } from '../components/UI';
<<<<<<< HEAD
import { GraduationCap, ShieldCheck, User, Users, ArrowLeft, Info } from 'lucide-react';
=======
import { GraduationCap, ShieldCheck, User, Users } from 'lucide-react';
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
<<<<<<< HEAD
  const [step, setStep] = useState(1);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [registerNumber, setRegisterNumber] = useState('');
  const [dob, setDob] = useState('');
  const [clubTab, setClubTab] = useState<'login' | 'register'>('login');
  const [registrationSubmitted, setRegistrationSubmitted] = useState(false);

  const handleRoleSelect = (role: Role) => {
    setSelectedRole(role);
    setStep(2);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRole) {
      // In a real app, we'd validate credentials here
      login(email || registerNumber, selectedRole);
      navigate('/');
    }
  };

  const handleRegisterClub = (e: React.FormEvent) => {
    e.preventDefault();
    setRegistrationSubmitted(true);
  };

  if (registrationSubmitted) {
    return (
      <div className="min-h-screen bg-stone-50 flex flex-col items-center justify-center p-6">
        <Card className="w-full max-w-md p-8 text-center space-y-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full mb-4">
            <Info size={32} />
          </div>
          <h2 className="text-2xl font-bold text-stone-900">Request Submitted</h2>
          <p className="text-stone-600">Your club registration request has been submitted and is pending admin approval.</p>
          <Button onClick={() => { setRegistrationSubmitted(false); setStep(1); setSelectedRole(null); }} className="w-full">
            Back to Login
          </Button>
        </Card>
      </div>
    );
  }

=======
  const [email, setEmail] = useState('');

  const handleLogin = (role: Role) => {
    if (!email) {
      alert('Please enter an email');
      return;
    }
    login(email, role);
    navigate('/');
  };

>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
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

<<<<<<< HEAD
        {step === 1 ? (
          <div className="space-y-4">
            <p className="text-xs font-semibold text-stone-400 uppercase tracking-widest text-center">Select Your Role</p>
            <div className="grid grid-cols-2 gap-4">
              <RoleCard 
                icon={<ShieldCheck size={24} />} 
                title="Admin" 
                onClick={() => handleRoleSelect(Role.ADMIN)} 
                color="text-emerald-600"
              />
              <RoleCard 
                icon={<Users size={24} />} 
                title="Seating Manager" 
                onClick={() => handleRoleSelect(Role.SEATING_MANAGER)} 
                color="text-blue-600"
              />
              <RoleCard 
                icon={<User size={24} />} 
                title="Student" 
                onClick={() => handleRoleSelect(Role.STUDENT)} 
                color="text-amber-600"
              />
              <RoleCard 
                icon={<GraduationCap size={24} />} 
                title="Faculty" 
                onClick={() => handleRoleSelect(Role.FACULTY)} 
                color="text-emerald-600"
              />
              <RoleCard 
                icon={<Users size={24} />} 
                title="Club Coordinator" 
                onClick={() => handleRoleSelect(Role.CLUB_COORDINATOR)} 
                color="text-purple-600"
              />
            </div>
          </div>
        ) : (
          <Card className="p-8 space-y-6">
            <button 
              onClick={() => setStep(1)}
              className="flex items-center gap-2 text-sm text-stone-400 hover:text-stone-600 transition-colors mb-4"
            >
              <ArrowLeft size={16} />
              Back to roles
            </button>

            <h2 className="text-xl font-bold text-stone-900">
              {selectedRole === Role.CLUB_COORDINATOR ? 'Club Coordinator' : selectedRole?.replace('_', ' ')} Login
            </h2>

            {selectedRole === Role.CLUB_COORDINATOR && (
              <div className="flex border-b border-stone-100 mb-6">
                <button 
                  className={`flex-1 py-2 text-sm font-bold transition-colors ${clubTab === 'login' ? 'text-emerald-600 border-b-2 border-emerald-600' : 'text-stone-400'}`}
                  onClick={() => setClubTab('login')}
                >
                  Login
                </button>
                <button 
                  className={`flex-1 py-2 text-sm font-bold transition-colors ${clubTab === 'register' ? 'text-emerald-600 border-b-2 border-emerald-600' : 'text-stone-400'}`}
                  onClick={() => setClubTab('register')}
                >
                  Register
                </button>
              </div>
            )}

            {selectedRole === Role.CLUB_COORDINATOR && clubTab === 'register' ? (
              <form onSubmit={handleRegisterClub} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-500 uppercase">Club Name</label>
                  <input type="text" required className="w-full px-4 py-2 rounded-xl border border-stone-200 outline-none focus:ring-2 focus:ring-emerald-500" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-500 uppercase">Club Description</label>
                  <textarea required className="w-full px-4 py-2 rounded-xl border border-stone-200 outline-none focus:ring-2 focus:ring-emerald-500 h-24 resize-none" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-500 uppercase">Coordinator Name</label>
                  <input type="text" required className="w-full px-4 py-2 rounded-xl border border-stone-200 outline-none focus:ring-2 focus:ring-emerald-500" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-stone-500 uppercase">Register Number</label>
                  <input type="text" required className="w-full px-4 py-2 rounded-xl border border-stone-200 outline-none focus:ring-2 focus:ring-emerald-500" />
                </div>
                <Button type="submit" className="w-full py-3">Request Approval</Button>
              </form>
            ) : (
              <form onSubmit={handleLogin} className="space-y-4">
                {selectedRole === Role.STUDENT ? (
                  <>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-stone-500 uppercase">Register Number</label>
                      <input 
                        type="text" 
                        required 
                        value={registerNumber}
                        onChange={(e) => setRegisterNumber(e.target.value)}
                        className="w-full px-4 py-2 rounded-xl border border-stone-200 outline-none focus:ring-2 focus:ring-emerald-500" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-stone-500 uppercase">Date of Birth</label>
                      <input 
                        type="date" 
                        required 
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        className="w-full px-4 py-2 rounded-xl border border-stone-200 outline-none focus:ring-2 focus:ring-emerald-500" 
                      />
                    </div>
                  </>
                ) : (selectedRole === Role.ADMIN || selectedRole === Role.FACULTY) ? (
                  <>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-stone-500 uppercase">Username or Email</label>
                      <input 
                        type="text" 
                        required 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2 rounded-xl border border-stone-200 outline-none focus:ring-2 focus:ring-emerald-500" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-stone-500 uppercase">Password</label>
                      <input 
                        type="password" 
                        required 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-2 rounded-xl border border-stone-200 outline-none focus:ring-2 focus:ring-emerald-500" 
                      />
                    </div>
                  </>
                ) : selectedRole === Role.SEATING_MANAGER ? (
                  <>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-stone-500 uppercase">Email</label>
                      <input 
                        type="email" 
                        required 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2 rounded-xl border border-stone-200 outline-none focus:ring-2 focus:ring-emerald-500" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-stone-500 uppercase">Password</label>
                      <input 
                        type="password" 
                        required 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-2 rounded-xl border border-stone-200 outline-none focus:ring-2 focus:ring-emerald-500" 
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-stone-500 uppercase">Coordinator Email</label>
                      <input 
                        type="email" 
                        required 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2 rounded-xl border border-stone-200 outline-none focus:ring-2 focus:ring-emerald-500" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-stone-500 uppercase">Date of Birth</label>
                      <input 
                        type="date" 
                        required 
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        className="w-full px-4 py-2 rounded-xl border border-stone-200 outline-none focus:ring-2 focus:ring-emerald-500" 
                      />
                    </div>
                  </>
                )}
                <Button type="submit" className="w-full py-3">Login</Button>
              </form>
            )}
          </Card>
        )}
=======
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
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef

        <p className="text-center text-sm text-stone-400">
          &copy; 2024 AcadLogix Systems. All rights reserved.
        </p>
      </div>
    </div>
  );
}
<<<<<<< HEAD

function RoleCard({ icon, title, onClick, color }: { icon: React.ReactNode, title: string, onClick: () => void, color: string }) {
  return (
    <button 
      onClick={onClick}
      className="flex flex-col items-center justify-center p-6 bg-white rounded-2xl border border-stone-100 shadow-sm hover:shadow-md hover:border-emerald-500 transition-all group"
    >
      <div className={`mb-3 p-3 rounded-xl bg-stone-50 group-hover:bg-emerald-50 transition-colors ${color}`}>
        {icon}
      </div>
      <span className="text-sm font-bold text-stone-700 group-hover:text-emerald-600 transition-colors text-center">{title}</span>
    </button>
  );
}
=======
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
