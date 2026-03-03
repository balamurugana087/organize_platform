import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Card, Button } from '../../components/UI';
import { BookOpen, Calendar, Clock, MapPin, ChevronRight, FileText } from 'lucide-react';
import { academicService } from '../../services/academicService';

export default function StudentDashboard() {
  const { user } = useAuth();
  const [marksData, setMarksData] = useState<any[]>([]);

  useEffect(() => {
    if (!user?.id) return;
    const unsubscribe = academicService.subscribeToMarks(user.id, (data) => {
      setMarksData(data);
    });
    return () => unsubscribe();
  }, [user?.id]);

  const stats = [
    { label: 'ACTIVE COURSES', value: '6', icon: BookOpen },
    { label: 'UPCOMING EXAMS', value: '2', icon: Calendar },
    { label: 'ATTENDANCE', value: marksData.length > 0 ? '90%' : '88%', icon: Clock },
  ];

  const exams = [
    { id: 1, subject: 'Data Structures', date: '2026-05-10', time: '10:00 AM', room: 'LH-101' },
    { id: 2, subject: 'Algorithms', date: '2026-05-12', time: '02:00 PM', room: 'LH-202' },
  ];


  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-stone-900">Hello, {user?.name}</h1>
          <p className="text-stone-500">Here is your academic overview for today.</p>
        </div>
        <Button variant="outline" className="gap-2" onClick={() => window.location.href = '/calendar'}>
          <Calendar size={18} />
          Academic Calendar
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-8 hover:shadow-md transition-all duration-300 group">
            <div className="flex flex-col gap-6">
              <div className="w-12 h-12 rounded-2xl bg-stone-50 border border-stone-100 flex items-center justify-center text-stone-400 group-hover:bg-emerald-50 group-hover:text-emerald-500 transition-colors">
                <stat.icon size={24} />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold text-stone-400 uppercase tracking-widest">{stat.label}</p>
                <p className="text-3xl font-bold text-stone-900">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="overflow-hidden">
        <div className="px-8 py-6 border-b border-stone-100 flex items-center justify-between bg-white">
          <h3 className="text-lg font-bold text-stone-900">Exam Schedule</h3>
          <button className="text-sm font-medium text-stone-400 hover:text-stone-900 transition-colors">View All</button>
        </div>
        <div className="divide-y divide-stone-50">
          {exams.map((exam) => (
            <div key={exam.id} className="px-8 py-6 flex items-center justify-between hover:bg-stone-50/50 transition-colors group">
              <div className="flex items-center gap-6">
                <div className="w-10 h-10 rounded-xl bg-stone-50 flex items-center justify-center text-stone-400 group-hover:bg-emerald-50 group-hover:text-emerald-500 transition-colors">
                  <FileText size={20} />
                </div>
                <div className="space-y-1">
                  <p className="font-bold text-stone-900">{exam.subject}</p>
                  <div className="flex items-center gap-4 text-sm text-stone-400">
                    <div className="flex items-center gap-1.5">
                      <Calendar size={14} />
                      <span>{exam.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock size={14} />
                      <span>{exam.time}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-stone-400 font-medium">
                <MapPin size={16} />
                <span className="text-sm">{exam.room}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
