import { useAuth } from '../../context/AuthContext';
import { Card, Button } from '../../components/UI';
import { MapPin, Info, Download, Share2 } from 'lucide-react';
import { SeatingGrid } from '../../components/SeatingGrid';

export default function StudentSeatPage() {
  const { user } = useAuth();

  // Mock data for the student's current exam
  const currentExam = {
    subject: 'Data Structures & Algorithms',
    code: 'CS301',
    date: 'April 10, 2024',
    time: '10:00 AM - 01:00 PM',
    room: 'Main Hall, Block B',
    seat: 'R2-C4',
    row: 2,
    col: 4
  };

  const allocations = [
    { row: 2, col: 4, studentId: user?.id || 'S001', name: user?.name || 'Student', dept: 'CS' },
    { row: 0, col: 0, studentId: 'S002', name: 'Bob', dept: 'EC' },
    { row: 1, col: 1, studentId: 'S003', name: 'Charlie', dept: 'ME' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">My Assigned Seat</h1>
          <p className="text-stone-500">View your exact location in the examination hall.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <Share2 size={18} />
            Share
          </Button>
          <Button className="gap-2">
            <Download size={18} />
            Download Map
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-6">
          <Card className="p-6 bg-emerald-600 text-white shadow-lg shadow-emerald-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-white/20 rounded-lg">
                <MapPin size={24} />
              </div>
              <h3 className="font-bold text-lg">Current Assignment</h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold text-white/60 uppercase tracking-widest">Subject</p>
                <p className="text-lg font-semibold">{currentExam.subject}</p>
                <p className="text-sm text-white/80">{currentExam.code}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-bold text-white/60 uppercase tracking-widest">Room</p>
                  <p className="font-medium">{currentExam.room}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-white/60 uppercase tracking-widest">Seat Number</p>
                  <p className="text-2xl font-black">{currentExam.seat}</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Info size={18} className="text-stone-400" />
              <h3 className="font-semibold text-stone-900">Hall Instructions</h3>
            </div>
            <ul className="space-y-3">
              {[
                'Arrive at least 15 minutes before start.',
                'Carry your physical ID card at all times.',
                'Electronic devices are strictly prohibited.',
                'Maintain silence once inside the hall.'
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-stone-600">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                  {text}
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <Card className="lg:col-span-2 p-8 flex flex-col items-center justify-center">
          <div className="w-full mb-6 flex items-center justify-between">
            <h3 className="font-bold text-stone-900">Hall Layout Visualization</h3>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-xs">
                <div className="w-3 h-3 rounded bg-emerald-500" />
                <span className="font-medium">Your Seat</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-3 h-3 rounded bg-stone-200" />
                <span className="text-stone-500">Other Seats</span>
              </div>
            </div>
          </div>
          
          <SeatingGrid 
            rows={8} 
            cols={10} 
            allocations={allocations}
            highlightStudentId={user?.id}
          />
          
          <div className="mt-8 p-4 bg-stone-50 rounded-xl border border-stone-100 w-full text-center">
            <p className="text-sm text-stone-500">
              The entrance is located at the <span className="font-bold text-stone-900">Bottom Left</span> of this grid.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
