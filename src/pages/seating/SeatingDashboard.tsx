import { useState } from 'react';
<<<<<<< HEAD
import { Card, Button, Table, Modal } from '../../components/UI';
import { FileText, MapPin, Users, CheckCircle, ArrowRight, Save } from 'lucide-react';

export default function SeatingDashboard() {
  const [view, setView] = useState<'list' | 'allocate'>('list');
  const [selectedExam, setSelectedExam] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const approvedExams = [
    { id: 1, title: 'End Semester - Mathematics', date: '2024-04-10', students: 120, status: 'Approved' },
    { id: 2, title: 'End Semester - Physics', date: '2024-04-12', students: 115, status: 'Approved' },
    { id: 3, title: 'End Semester - Computer Science', date: '2024-04-15', students: 130, status: 'Approved' },
  ];

  const blocks = [
    { name: 'Block A', rooms: [
      { id: 'A101', name: 'Room 101', capacity: 40 },
      { id: 'A102', name: 'Room 102', capacity: 40 },
      { id: 'A201', name: 'Room 201', capacity: 60 },
    ]},
    { name: 'Block B', rooms: [
      { id: 'B101', name: 'Room 101', capacity: 30 },
      { id: 'B102', name: 'Room 102', capacity: 30 },
      { id: 'B201', name: 'Room 201', capacity: 50 },
    ]},
  ];

  const [selectedRooms, setSelectedRooms] = useState<string[]>([]);

  const handleAllocate = (exam: any) => {
    setSelectedExam(exam);
    setView('allocate');
  };

  const toggleRoom = (roomId: string) => {
    setSelectedRooms(prev => 
      prev.includes(roomId) ? prev.filter(id => id !== roomId) : [...prev, roomId]
    );
  };

  const totalCapacity = selectedRooms.reduce((acc, roomId) => {
    const room = blocks.flatMap(b => b.rooms).find(r => r.id === roomId);
    return acc + (room?.capacity || 0);
  }, 0);

  if (view === 'allocate') {
    return (
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => setView('list')} className="p-2">
              <ArrowRight className="rotate-180" size={20} />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-stone-900">Allocate Seating</h1>
              <p className="text-stone-500">{selectedExam.title} • {selectedExam.date}</p>
            </div>
          </div>
          <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700" onClick={() => setIsModalOpen(true)}>
            <Save size={18} />
            Confirm Allocation
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {blocks.map((block) => (
              <Card key={block.name} className="p-6">
                <h3 className="text-lg font-bold text-stone-900 mb-4 flex items-center gap-2">
                  <MapPin className="text-emerald-500" size={20} />
                  {block.name}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {block.rooms.map((room) => (
                    <button
                      key={room.id}
                      onClick={() => toggleRoom(room.id)}
                      className={`p-4 rounded-2xl border-2 text-left transition-all ${
                        selectedRooms.includes(room.id)
                          ? 'border-emerald-500 bg-emerald-50'
                          : 'border-stone-100 bg-white hover:border-stone-200'
                      }`}
                    >
                      <p className="text-sm font-bold text-stone-900">{room.name}</p>
                      <p className="text-xs text-stone-500 mt-1 uppercase font-bold tracking-widest">Cap: {room.capacity}</p>
                    </button>
                  ))}
                </div>
              </Card>
            ))}
          </div>

          <div className="space-y-6">
            <Card className="p-6 bg-stone-900 text-white">
              <h3 className="text-lg font-bold mb-4">Allocation Summary</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <p className="text-xs font-bold text-stone-400 uppercase tracking-widest">Required Seats</p>
                  <p className="text-lg font-bold">{selectedExam.students}</p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-xs font-bold text-stone-400 uppercase tracking-widest">Allocated Seats</p>
                  <p className={`text-lg font-bold ${totalCapacity >= selectedExam.students ? 'text-emerald-400' : 'text-red-400'}`}>
                    {totalCapacity}
                  </p>
                </div>
                <div className="pt-4 border-t border-stone-800">
                  <div className="w-full bg-stone-800 h-2 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-500 ${totalCapacity >= selectedExam.students ? 'bg-emerald-500' : 'bg-red-500'}`}
                      style={{ width: `${Math.min((totalCapacity / selectedExam.students) * 100, 100)}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-stone-400 mt-2 text-center uppercase font-bold">
                    {totalCapacity >= selectedExam.students ? 'Capacity Met' : `${selectedExam.students - totalCapacity} more seats needed`}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-sm font-bold text-stone-900 mb-4 uppercase tracking-widest">Selected Rooms</h3>
              <div className="space-y-2">
                {selectedRooms.length === 0 ? (
                  <p className="text-xs text-stone-400 italic">No rooms selected</p>
                ) : (
                  selectedRooms.map(roomId => {
                    const room = blocks.flatMap(b => b.rooms).find(r => r.id === roomId);
                    return (
                      <div key={roomId} className="flex justify-between items-center p-2 bg-stone-50 rounded-lg text-xs">
                        <span className="font-bold text-stone-700">{room?.name}</span>
                        <span className="text-stone-400">Cap: {room?.capacity}</span>
                      </div>
                    );
                  })
                )}
              </div>
            </Card>
          </div>
        </div>

        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Confirm Allocation">
          <div className="space-y-6">
            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center gap-4">
              <div className="p-3 bg-white rounded-xl text-emerald-600 shadow-sm">
                <CheckCircle size={24} />
              </div>
              <div>
                <p className="text-sm font-bold text-stone-900">Ready to Publish</p>
                <p className="text-xs text-stone-500">Seating for {selectedExam.title} will be visible to students.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setIsModalOpen(false)}>Cancel</Button>
              <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700" onClick={() => {
                setIsModalOpen(false);
                setView('list');
                alert('Seating allocation published successfully!');
              }}>Confirm & Publish</Button>
            </div>
          </div>
        </Modal>
      </div>
    );
  }

=======
import { Card, Button } from '../../components/UI';
import { Grid, Upload, Play, RefreshCw } from 'lucide-react';
import { SeatingGrid } from '../../components/SeatingGrid';

export default function SeatingDashboard() {
  const [isGenerated, setIsGenerated] = useState(false);
  const [seed, setSeed] = useState('1234');

  // Mock allocation data
  const allocations = [
    { row: 0, col: 0, studentId: 'S001', name: 'Alice', dept: 'CS' },
    { row: 0, col: 2, studentId: 'S002', name: 'Bob', dept: 'EC' },
    { row: 1, col: 1, studentId: 'S003', name: 'Charlie', dept: 'ME' },
    { row: 2, col: 0, studentId: 'S004', name: 'Diana', dept: 'CS' },
    { row: 2, col: 3, studentId: 'S005', name: 'Ethan', dept: 'CS' },
  ];

>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
<<<<<<< HEAD
          <h1 className="text-2xl font-bold text-stone-900">Exam Seating Management</h1>
          <p className="text-stone-500">View approved exams and allocate seating arrangements.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 bg-stone-900 text-white">
          <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-1">Approved Exams</p>
          <p className="text-3xl font-bold">12</p>
        </Card>
        <Card className="p-6">
          <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-1">Allocated</p>
          <p className="text-3xl font-bold text-emerald-600">8</p>
        </Card>
        <Card className="p-6">
          <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-1">Pending Allocation</p>
          <p className="text-3xl font-bold text-red-600">4</p>
        </Card>
      </div>

      <Card>
        <div className="p-4 border-b border-stone-200 bg-stone-50/50">
          <h3 className="text-sm font-bold text-stone-900 uppercase tracking-widest">Approved Examinations</h3>
        </div>
        <Table headers={['Exam Title', 'Date', 'Students', 'Status', 'Action']}>
          {approvedExams.map((exam) => (
            <tr key={exam.id} className="hover:bg-stone-50/50 transition-colors">
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-stone-100 rounded-lg text-stone-400">
                    <FileText size={18} />
                  </div>
                  <span className="text-sm font-semibold text-stone-900">{exam.title}</span>
                </div>
              </td>
              <td className="px-6 py-4 text-sm text-stone-600">{exam.date}</td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-2 text-sm text-stone-600">
                  <Users size={14} />
                  {exam.students}
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-1.5 text-emerald-600">
                  <CheckCircle size={14} />
                  <span className="text-xs font-bold uppercase tracking-wider">{exam.status}</span>
                </div>
              </td>
              <td className="px-6 py-4">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="gap-2 text-emerald-600 border-emerald-100 hover:bg-emerald-50"
                  onClick={() => handleAllocate(exam)}
                >
                  Allocate Seating
                  <ArrowRight size={14} />
                </Button>
              </td>
            </tr>
          ))}
        </Table>
      </Card>
=======
          <h1 className="text-2xl font-bold text-stone-900">Seating Management</h1>
          <p className="text-stone-500">Configure and generate seating arrangements for examinations.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <Upload size={18} />
            Import Data
          </Button>
          <Button 
            onClick={() => setIsGenerated(true)}
            className="gap-2"
          >
            <Play size={18} />
            Generate Seating
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <Card className="p-6 space-y-6">
          <h3 className="font-semibold text-stone-900 border-b border-stone-100 pb-2">Configuration</h3>
          
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-stone-500 uppercase">Room Layout</label>
              <select className="w-full px-3 py-2 rounded-lg border border-stone-200 text-sm">
                <option>Main Hall (10x10)</option>
                <option>Lab 1 (5x8)</option>
                <option>Seminar Room (6x6)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-stone-500 uppercase">Generation Seed</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={seed}
                  onChange={(e) => setSeed(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-lg border border-stone-200 text-sm"
                />
                <Button variant="outline" size="sm" onClick={() => setSeed(Math.floor(Math.random() * 10000).toString())}>
                  <RefreshCw size={14} />
                </Button>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-stone-500 uppercase">Department Spacing</label>
              <input type="range" className="w-full" />
            </div>
          </div>

          <div className="pt-4">
            <div className="p-4 bg-stone-50 rounded-xl border border-stone-100">
              <p className="text-xs text-stone-500 mb-2">Legend</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-3 rounded bg-blue-500" />
                  <span>Computer Science</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-3 rounded bg-amber-500" />
                  <span>Electronics</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-3 rounded bg-emerald-500" />
                  <span>Mechanical</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <Card className="lg:col-span-3 p-8 flex flex-col items-center justify-center min-h-[500px]">
          {!isGenerated ? (
            <div className="text-center space-y-4 max-w-xs">
              <div className="w-16 h-16 bg-stone-100 rounded-2xl flex items-center justify-center text-stone-400 mx-auto">
                <Grid size={32} />
              </div>
              <h3 className="text-lg font-semibold text-stone-900">No Seating Generated</h3>
              <p className="text-sm text-stone-500">Configure the parameters and click generate to view the 2D seating grid.</p>
            </div>
          ) : (
            <div className="w-full space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-stone-900">2D Seating Grid - Main Hall</h3>
                <span className="text-xs font-medium px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full">Seed: {seed}</span>
              </div>
              <SeatingGrid 
                rows={8} 
                cols={10} 
                allocations={allocations}
              />
            </div>
          )}
        </Card>
      </div>
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
    </div>
  );
}
