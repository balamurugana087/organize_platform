<<<<<<< HEAD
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
=======
import { useAuth } from '../../context/AuthContext';
import { Card, Table, Button } from '../../components/UI';
import { Calendar, MapPin, FileText, CheckCircle } from 'lucide-react';

export default function StudentDashboard() {
  const { user } = useAuth();

  const exams = [
    { id: 1, subject: 'Data Structures', date: '2024-04-10', time: '10:00 AM', room: 'Main Hall', seat: 'R2-C4' },
    { id: 2, subject: 'Operating Systems', date: '2024-04-12', time: '10:00 AM', room: 'Lab 1', seat: 'R1-C8' },
    { id: 3, subject: 'Computer Networks', date: '2024-04-15', time: '02:00 PM', room: 'Main Hall', seat: 'R5-C2' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Student Portal</h1>
          <p className="text-stone-500">Welcome, {user?.name}. View your exam schedule and hall tickets.</p>
        </div>
        <Button variant="outline" className="gap-2">
          <FileText size={18} />
          Download All Hall Tickets
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <div className="px-6 py-4 border-b border-stone-200">
            <h3 className="font-semibold text-stone-900">Exam Schedule</h3>
          </div>
          <Table headers={['Subject', 'Date & Time', 'Location', 'Seat', 'Action']}>
            {exams.map((exam) => (
              <tr key={exam.id}>
                <td className="px-6 py-4">
                  <p className="text-sm font-medium text-stone-900">{exam.subject}</p>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-sm text-stone-800">{exam.date}</span>
                    <span className="text-xs text-stone-400">{exam.time}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1 text-sm text-stone-600">
                    <MapPin size={14} />
                    {exam.room}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-bold text-emerald-600">{exam.seat}</span>
                </td>
                <td className="px-6 py-4">
                  <Button variant="ghost" size="sm">Details</Button>
                </td>
              </tr>
            ))}
          </Table>
        </Card>

        <div className="space-y-6">
          <Card className="p-6 bg-emerald-600 text-white">
            <h3 className="font-semibold mb-4">Next Examination</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Calendar size={20} className="opacity-70" />
                <div>
                  <p className="text-xs opacity-70 uppercase font-bold tracking-wider">Date</p>
                  <p className="font-medium">April 10, 2024</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={20} className="opacity-70" />
                <div>
                  <p className="text-xs opacity-70 uppercase font-bold tracking-wider">Location</p>
                  <p className="font-medium">Main Hall, Block B</p>
                </div>
              </div>
              <div className="pt-4 flex justify-center">
                <div className="bg-white p-2 rounded-xl">
                  {/* QR Placeholder */}
                  <div className="w-32 h-32 bg-stone-100 flex items-center justify-center border-2 border-stone-200 border-dashed rounded-lg">
                    <p className="text-[10px] text-stone-400 text-center px-2">QR Code Placeholder for Hall Ticket</p>
                  </div>
                </div>
              </div>
              <p className="text-center text-xs opacity-70">Scan for entry verification</p>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold text-stone-900 mb-4">Approved Events</h3>
            <div className="space-y-4">
              {[
                { title: 'AI Workshop', date: 'Mar 25' },
                { title: 'Hackathon 2024', date: 'Apr 02' },
              ].map((event, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-stone-50 rounded-xl border border-stone-100">
                  <div>
                    <p className="text-sm font-medium text-stone-900">{event.title}</p>
                    <p className="text-xs text-stone-400">{event.date}</p>
                  </div>
                  <CheckCircle size={16} className="text-emerald-500" />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
    </div>
  );
}
