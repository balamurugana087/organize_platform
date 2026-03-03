import { useState, useMemo } from 'react';
import { Card, Button } from '../../components/UI';
import { Grid, Play, Save, Download, Settings, AlertTriangle } from 'lucide-react';
import { SeatingGrid } from '../../components/SeatingGrid';
import { generateSeating, Student, Room, Assignment } from '../../utils/seatingAlgorithm';

const MOCK_STUDENTS: Student[] = Array.from({ length: 100 }, (_, i) => ({
  id: `S${(i + 1).toString().padStart(3, '0')}`,
  name: `Student ${i + 1}`,
  department: ['CSE', 'ECE', 'MECH', 'CIVIL'][Math.floor(Math.random() * 4)]
}));

const MOCK_ROOMS: Room[] = [
  { id: 'Main Hall', rows: 10, columns: 12 },
  { id: 'Lab 1', rows: 6, columns: 8 },
  { id: 'Seminar Room', rows: 8, columns: 10 }
];

export default function SeatingGeneratePage() {
  const [isGenerated, setIsGenerated] = useState(false);
  const [results, setResults] = useState<{ assignments: Assignment[], violations: number } | null>(null);
  const [config, setConfig] = useState({
    room: 'Main Hall',
    exam: 'End Semester Exams',
    spacing: 1,
    departmentMixing: true
  });

  const selectedRoom = useMemo(() => 
    MOCK_ROOMS.find(r => r.id === config.room) || MOCK_ROOMS[0]
  , [config.room]);

  const handleRunAlgorithm = () => {
    try {
      // For the demo, we use a subset of students based on room capacity
      const capacity = selectedRoom.rows * selectedRoom.columns;
      const studentsToAssign = MOCK_STUDENTS.slice(0, Math.floor(capacity * 0.9));
      
      const result = generateSeating(studentsToAssign, [selectedRoom], Date.now());
      setResults(result);
      setIsGenerated(true);
    } catch (error) {
      console.error("Seating generation failed:", error);
      alert("Failed to generate seating. Check capacity.");
    }
  };

  const allocations = useMemo(() => {
    if (!results) return [];
    return results.assignments.map(a => ({
      row: a.row,
      col: a.col,
      studentId: a.studentId,
      name: a.name,
      dept: a.department
    }));
  }, [results]);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Generate Seating</h1>
          <p className="text-stone-500">Run the allocation algorithm to assign seats to students.</p>
        </div>
        {isGenerated && (
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2">
              <Download size={18} />
              Export PDF
            </Button>
            <Button className="gap-2">
              <Save size={18} />
              Save Arrangement
            </Button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <Card className="p-6 space-y-6 h-fit">
          <div className="flex items-center gap-2 mb-2">
            <Settings size={18} className="text-stone-400" />
            <h3 className="font-semibold text-stone-900">Algorithm Settings</h3>
          </div>
          
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-stone-500 uppercase">Target Room</label>
              <select 
                value={config.room}
                onChange={e => setConfig({...config, room: e.target.value})}
                className="w-full px-3 py-2 rounded-lg border border-stone-200 text-sm"
              >
                <option>Main Hall</option>
                <option>Lab 1</option>
                <option>Seminar Room</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-stone-500 uppercase">Exam Session</label>
              <select 
                value={config.exam}
                onChange={e => setConfig({...config, exam: e.target.value})}
                className="w-full px-3 py-2 rounded-lg border border-stone-200 text-sm"
              >
                <option>End Semester Exams</option>
                <option>Mid-Term Assessment</option>
                <option>Entrance Exam</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-stone-500 uppercase">Seat Spacing ({config.spacing})</label>
              <input 
                type="range" 
                min="0" 
                max="3" 
                value={config.spacing}
                onChange={e => setConfig({...config, spacing: parseInt(e.target.value)})}
                className="w-full" 
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-sm text-stone-600">Mix Departments</span>
              <input 
                type="checkbox" 
                checked={config.departmentMixing}
                onChange={e => setConfig({...config, departmentMixing: e.target.checked})}
                className="w-4 h-4 rounded border-stone-300 text-emerald-600 focus:ring-emerald-500"
              />
            </div>
          </div>

          <Button 
            onClick={handleRunAlgorithm}
            className="w-full gap-2 py-3"
          >
            <Play size={18} />
            Run Algorithm
          </Button>
        </Card>

        <Card className="lg:col-span-3 p-8 flex flex-col min-h-[600px]">
          {!isGenerated ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-20 h-20 bg-stone-50 rounded-3xl flex items-center justify-center text-stone-300 border border-stone-100">
                <Grid size={40} />
              </div>
              <div className="max-w-xs">
                <h3 className="text-lg font-semibold text-stone-900">Ready to Generate</h3>
                <p className="text-sm text-stone-500">
                  Select your parameters and run the algorithm to generate an optimized seating plan.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="flex items-center justify-between border-b border-stone-100 pb-4">
                <div>
                  <h3 className="font-bold text-stone-900 text-lg">{config.room} - Seating Plan</h3>
                  <p className="text-sm text-stone-500">{config.exam}</p>
                </div>
                <div className="flex gap-6">
                  <div className="text-right">
                    <p className="text-xs font-bold text-stone-400 uppercase">Violations</p>
                    <p className={`text-xl font-bold ${results?.violations === 0 ? 'text-emerald-600' : 'text-amber-500'}`}>
                      {results?.violations}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-stone-400 uppercase">Efficiency</p>
                    <p className="text-xl font-bold text-emerald-600">
                      {Math.round((allocations.length / (selectedRoom.rows * selectedRoom.columns)) * 100)}%
                    </p>
                  </div>
                </div>
              </div>
              
              {results && results.violations > 0 && (
                <div className="p-3 bg-amber-50 border border-amber-100 rounded-lg flex items-center gap-3 text-amber-800 text-sm">
                  <AlertTriangle size={18} />
                  <span>Detected {results.violations} adjacency violations. Consider increasing spacing or adjusting department mix.</span>
                </div>
              )}

              <SeatingGrid 
                rows={selectedRoom.rows} 
                cols={selectedRoom.columns} 
                allocations={allocations}
              />

              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-stone-50 rounded-xl border border-stone-100">
                  <p className="text-xs font-bold text-stone-400 uppercase mb-1">Total Seats</p>
                  <p className="text-xl font-bold text-stone-900">{selectedRoom.rows * selectedRoom.columns}</p>
                </div>
                <div className="p-4 bg-stone-50 rounded-xl border border-stone-100">
                  <p className="text-xs font-bold text-stone-400 uppercase mb-1">Allocated</p>
                  <p className="text-xl font-bold text-stone-900">{allocations.length}</p>
                </div>
                <div className="p-4 bg-stone-50 rounded-xl border border-stone-100">
                  <p className="text-xs font-bold text-stone-400 uppercase mb-1">Empty</p>
                  <p className="text-xl font-bold text-stone-900">{(selectedRoom.rows * selectedRoom.columns) - allocations.length}</p>
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
