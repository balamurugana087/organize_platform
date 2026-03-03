import React, { useState } from 'react';
import { Card, Table, Button } from '../../components/UI';
import { Search, Save, BookOpen, Edit2 } from 'lucide-react';

export default function FacultyMarksPage() {
  const [students, setStudents] = useState([
    { id: 'CS001', name: 'Alice Johnson', marks: 85, total: 100 },
    { id: 'CS002', name: 'Bob Smith', marks: 78, total: 100 },
    { id: 'CS003', name: 'Charlie Davis', marks: 92, total: 100 },
    { id: 'CS004', name: 'Diana Prince', marks: 88, total: 100 },
    { id: 'CS005', name: 'Ethan Hunt', marks: 95, total: 100 },
  ]);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [tempMarks, setTempMarks] = useState<number>(0);

  const startEditing = (id: string, currentMarks: number) => {
    setEditingId(id);
    setTempMarks(currentMarks);
  };

  const saveMarks = (id: string) => {
    setStudents(students.map(s => s.id === id ? { ...s, marks: tempMarks } : s));
    setEditingId(null);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Student Marks Management</h1>
          <p className="text-stone-500">Update internal assessment marks for Operating Systems.</p>
        </div>
        <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700">
          <Save size={18} />
          Publish All
        </Button>
      </div>

      <Card>
        <div className="p-4 border-b border-stone-200 flex items-center justify-between bg-stone-50/50">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
              <input 
                type="text" 
                placeholder="Search students..." 
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-stone-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
              />
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-stone-200 text-sm font-bold text-stone-600">
              <BookOpen size={16} />
              <span>Assessment: Mid-Term 1</span>
            </div>
          </div>
        </div>
        <Table headers={['Student ID', 'Name', 'Marks / 100', 'Action']}>
          {students.map((student) => (
            <tr key={student.id} className="hover:bg-stone-50/50 transition-colors">
              <td className="px-6 py-4">
                <span className="text-sm font-mono font-bold text-stone-900">{student.id}</span>
              </td>
              <td className="px-6 py-4">
                <span className="text-sm font-semibold text-stone-900">{student.name}</span>
              </td>
              <td className="px-6 py-4">
                {editingId === student.id ? (
                  <div className="flex items-center gap-2">
                    <input 
                      type="number" 
                      value={tempMarks}
                      onChange={(e) => setTempMarks(Number(e.target.value))}
                      className="w-20 px-3 py-1 rounded-lg border border-emerald-500 outline-none focus:ring-2 focus:ring-emerald-200 text-sm font-bold"
                      max={100}
                      min={0}
                    />
                    <span className="text-stone-400">/ 100</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-stone-900">{student.marks}</span>
                    <span className="text-stone-400">/ 100</span>
                  </div>
                )}
              </td>
              <td className="px-6 py-4">
                {editingId === student.id ? (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-emerald-600 font-bold hover:bg-emerald-50"
                    onClick={() => saveMarks(student.id)}
                  >
                    Save
                  </Button>
                ) : (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-stone-400 hover:text-stone-900 gap-2"
                    onClick={() => startEditing(student.id, student.marks)}
                  >
                    <Edit2 size={14} />
                    Edit
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </Table>
      </Card>
    </div>
  );
}
