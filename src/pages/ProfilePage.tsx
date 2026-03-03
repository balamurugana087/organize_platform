import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Role } from '../constants/roles';
import { Card, Button } from '../components/UI';
import { User, Mail, Shield, Calendar, GraduationCap, MapPin, Phone, BookOpen } from 'lucide-react';

export default function ProfilePage() {
  const { user } = useAuth();

  const profileInfo = [
    { label: 'Full Name', value: user?.name || 'User Name', icon: User },
    { label: 'Email Address', value: user?.email || 'user@university.edu', icon: Mail },
    { label: 'Role', value: user?.role.replace('_', ' ') || 'User Role', icon: Shield },
    { label: 'Department', value: 'Computer Science & Engineering', icon: BookOpen },
    { label: 'Academic Year', value: '2021 - 2025', icon: Calendar },
    { label: 'Phone Number', value: '+91 98765 43210', icon: Phone },
    { label: 'Location', value: 'Main Campus, Block A', icon: MapPin },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-stone-900">My Profile</h1>
        <p className="text-stone-500">View and manage your personal information and academic details.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Header Card */}
        <Card className="lg:col-span-1 p-8 flex flex-col items-center text-center space-y-4">
          <div className="w-32 h-32 rounded-full bg-emerald-50 border-4 border-white shadow-lg flex items-center justify-center text-emerald-600">
            <User size={64} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-stone-900">{user?.name}</h2>
            <p className="text-sm font-medium text-emerald-600 uppercase tracking-wider">{user?.role.replace('_', ' ')}</p>
          </div>
          <div className="w-full pt-6 border-t border-stone-100 flex justify-around">
            {user?.role === Role.STUDENT ? (
              <>
                <div className="text-center">
                  <p className="text-lg font-bold text-stone-900">8.5</p>
                  <p className="text-[10px] text-stone-400 uppercase font-bold">CGPA</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-stone-900">92%</p>
                  <p className="text-[10px] text-stone-400 uppercase font-bold">Attendance</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-stone-900">12</p>
                  <p className="text-[10px] text-stone-400 uppercase font-bold">Credits</p>
                </div>
              </>
            ) : user?.role === Role.FACULTY ? (
              <>
                <div className="text-center">
                  <p className="text-lg font-bold text-stone-900">5</p>
                  <p className="text-[10px] text-stone-400 uppercase font-bold">Courses</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-stone-900">120</p>
                  <p className="text-[10px] text-stone-400 uppercase font-bold">Students</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-stone-900">4.8</p>
                  <p className="text-[10px] text-stone-400 uppercase font-bold">Rating</p>
                </div>
              </>
            ) : (
              <div className="text-center w-full">
                <p className="text-sm font-bold text-stone-600">Administrative Access Level 4</p>
              </div>
            )}
          </div>
          <Button variant="outline" className="w-full mt-4">Edit Profile</Button>
        </Card>

        {/* Profile Details Card */}
        <Card className="lg:col-span-2 p-8">
          <h3 className="text-lg font-bold text-stone-900 mb-6 flex items-center gap-2">
            <GraduationCap className="text-emerald-500" size={20} />
            Academic Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {profileInfo.map((info) => (
              <div key={info.label} className="space-y-1">
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest flex items-center gap-2">
                  <info.icon size={12} />
                  {info.label}
                </p>
                <p className="text-sm font-semibold text-stone-800">{info.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-stone-100">
            <h3 className="text-lg font-bold text-stone-900 mb-4">Account Security</h3>
            <div className="flex items-center justify-between p-4 bg-stone-50 rounded-2xl border border-stone-100">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-xl border border-stone-200 text-stone-400">
                  <Shield size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-stone-800">Password</p>
                  <p className="text-xs text-stone-500">Last changed 3 months ago</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="text-emerald-600 font-bold">Change</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
