import { useState } from 'react';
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

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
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
    </div>
  );
}
