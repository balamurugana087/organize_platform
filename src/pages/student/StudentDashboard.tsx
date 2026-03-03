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
    </div>
  );
}
