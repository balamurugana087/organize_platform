import React, { useEffect, useState } from 'react';
import { Card, Button } from '../../components/UI';
import { Users, BookOpen, Clock, Calendar, CheckCircle, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { academicService } from '../../services/academicService';

export default function FacultyDashboard() {
  const { user } = useAuth();
  const [attendanceData, setAttendanceData] = useState<any[]>([]);

  useEffect(() => {
    if (!user?.id) return;
    const unsubscribe = academicService.subscribeToAttendance(user.id, (data) => {
      setAttendanceData(data);
    });
    return () => unsubscribe();
  }, [user?.id]);

  const stats = [
    { label: 'Total Students', value: '120', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Active Courses', value: '5', icon: BookOpen, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Avg Attendance', value: attendanceData.length > 0 ? '92%' : '88%', icon: CheckCircle, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Pending Marks', value: '2', icon: Clock, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  const [schedule, setSchedule] = useState([
    { time: '09:00 AM', subject: 'Data Structures', room: 'Room 302', type: 'Lecture' },
    { time: '11:30 AM', subject: 'Operating Systems', room: 'Lab 1', type: 'Practical' },
    { time: '02:00 PM', subject: 'Faculty Meeting', room: 'Conf Hall', type: 'Meeting' },
  ]);


  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Faculty Portal</h1>
          <p className="text-stone-500">Welcome back, Prof. {user?.name}. Manage your classes and students.</p>
        </div>
        <Button className="gap-2">
          <Calendar size={18} />
          Academic Calendar
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-6">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-stone-400 uppercase tracking-widest">{stat.label}</p>
                <p className="text-2xl font-bold text-stone-900">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-stone-900">Today's Schedule</h3>
            <Button variant="ghost" size="sm" className="text-emerald-600 font-bold">View Full Week</Button>
          </div>
          <div className="space-y-4">
            {schedule.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-stone-50 rounded-2xl border border-stone-100 hover:border-emerald-200 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="text-center min-w-[80px]">
                    <p className="text-sm font-bold text-stone-900">{item.time}</p>
                    <p className="text-[10px] text-stone-400 font-bold uppercase">{item.type}</p>
                  </div>
                  <div className="h-8 w-px bg-stone-200" />
                  <div>
                    <p className="text-sm font-bold text-stone-900">{item.subject}</p>
                    <p className="text-xs text-stone-500">{item.room}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="gap-2">
                  Take Attendance
                  <ArrowRight size={14} />
                </Button>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-bold text-stone-900 mb-6">Quick Actions</h3>
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start gap-3 py-6 rounded-2xl border-stone-100 hover:bg-stone-50">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                <Users size={18} />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-stone-900">Manage Attendance</p>
                <p className="text-[10px] text-stone-400 font-bold uppercase">Daily tracking</p>
              </div>
            </Button>
            <Button variant="outline" className="w-full justify-start gap-3 py-6 rounded-2xl border-stone-100 hover:bg-stone-50">
              <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                <BookOpen size={18} />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-stone-900">Update Marks</p>
                <p className="text-[10px] text-stone-400 font-bold uppercase">Internal assessments</p>
              </div>
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
