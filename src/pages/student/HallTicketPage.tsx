import { useAuth } from '../../context/AuthContext';
import { Card, Button } from '../../components/UI';
import { Printer, Download, QrCode } from 'lucide-react';

export default function HallTicketPage() {
  const { user } = useAuth();

  const subjects = [
    { code: 'CS801', name: 'Artificial Intelligence', date: '10-05-2026', session: 'FN' },
    { code: 'CS802', name: 'Cloud Computing', date: '12-05-2026', session: 'AN' },
    { code: 'CS803', name: 'Cyber Security', date: '15-05-2026', session: 'FN' },
  ];

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-stone-900">Hall Ticket</h1>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2 bg-white">
            <Printer size={18} />
            Print
          </Button>
          <Button className="gap-2 bg-stone-900 hover:bg-black">
            <Download size={18} />
            Download PDF
          </Button>
        </div>
      </div>

      <Card className="p-12 relative overflow-hidden bg-white border-stone-200 shadow-xl">
        {/* Decorative corner */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-stone-50 rounded-bl-full -mr-16 -mt-16 border border-stone-100" />
        
        <div className="relative space-y-12">
          {/* Header */}
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <h2 className="text-2xl font-black text-stone-900 tracking-tight uppercase">ACADLOGIX UNIVERSITY</h2>
              <p className="text-stone-500 font-medium">End Semester Examination - May 2026</p>
            </div>
            <div className="p-2 bg-white border-2 border-stone-900 rounded-xl">
              <QrCode size={64} className="text-stone-900" />
            </div>
          </div>

          {/* Student Info */}
          <div className="grid grid-cols-2 gap-y-10 gap-x-16">
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">STUDENT NAME</p>
              <p className="text-lg font-bold text-stone-900">{user?.name || 'boopathiv1409'}</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">DEPARTMENT</p>
              <p className="text-lg font-bold text-stone-900">{user?.department || 'Computer Science'}</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">REGISTER NUMBER</p>
              <p className="text-lg font-bold text-stone-900">2026CS1FDG</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">ACADEMIC YEAR</p>
              <p className="text-lg font-bold text-stone-900">2025 - 2026</p>
            </div>
          </div>

          {/* Subjects Table */}
          <div className="pt-4">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-stone-100">
                  <th className="pb-4 text-[10px] font-bold text-stone-300 uppercase tracking-widest">SUBJECT CODE</th>
                  <th className="pb-4 text-[10px] font-bold text-stone-300 uppercase tracking-widest">SUBJECT NAME</th>
                  <th className="pb-4 text-[10px] font-bold text-stone-300 uppercase tracking-widest">DATE</th>
                  <th className="pb-4 text-[10px] font-bold text-stone-300 uppercase tracking-widest text-right">SESSION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-50">
                {subjects.map((subject) => (
                  <tr key={subject.code}>
                    <td className="py-5 text-sm font-bold text-stone-900">{subject.code}</td>
                    <td className="py-5 text-sm font-bold text-stone-900">{subject.name}</td>
                    <td className="py-5 text-sm font-bold text-stone-900">{subject.date}</td>
                    <td className="py-5 text-sm font-bold text-stone-900 text-right">{subject.session}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="pt-12 flex justify-between items-end">
            <p className="text-[10px] text-stone-400 max-w-xs leading-relaxed italic">
              * This is a computer generated document. Please carry a valid ID proof along with this hall ticket to the examination hall.
            </p>
            <div className="text-right space-y-2">
              <div className="w-32 h-px bg-stone-900 ml-auto" />
              <p className="text-[10px] font-bold text-stone-900 uppercase tracking-widest">CONTROLLER OF EXAMS</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
