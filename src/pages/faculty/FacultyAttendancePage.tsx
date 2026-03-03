import React, { useState } from 'react';
import { Card, Table, Button } from '../../components/UI';
import { Search, Filter, CheckCircle, XCircle, Save, Users } from 'lucide-react';

export default function FacultyAttendancePage() {
  const [students, setStudents] = useState([
    { id: 'CS001', name: 'Alice Johnson', attendance: 'Present' },
    { id: 'CS002', name: 'Bob Smith', attendance: 'Present' },
    { id: 'CS003', name: 'Charlie Davis', attendance: 'Absent' },
    { id: 'CS004', name: 'Diana Prince', attendance: 'Present' },
    { id: 'CS005', name: 'Ethan Hunt', attendance: 'Present' },
  ]);

  const toggleAttendance = (id: string) => {
    setStudents(students.map(s => 
      s.id === id ? { ...s, attendance: s.attendance === 'Present' ? 'Absent' : 'Present' } : s
    ));
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Student Attendance</h1>
          <p className="text-stone-500">Track and manage student presence for Data Structures (Sec A).</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <Filter size={18} />
            Filter Class
          </Button>
          <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700">
            <Save size={18} />
            Save Attendance
          </Button>
        </div>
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
              <Users size={16} />
              <span>Total: {students.length}</span>
              <span className="text-emerald-600 ml-2">Present: {students.filter(s => s.attendance === 'Present').length}</span>
            </div>
          </div>
          <div className="text-sm font-bold text-stone-400 uppercase tracking-widest">
            Date: {new Date().toLocaleDateString()}
          </div>
        </div>
        <Table headers={['Student ID', 'Name', 'Status', 'Action']}>
          {students.map((student) => (
            <tr key={student.id} className="hover:bg-stone-50/50 transition-colors">
              <td className="px-6 py-4">
                <span className="text-sm font-mono font-bold text-stone-900">{student.id}</span>
              </td>
              <td className="px-6 py-4">
                <span className="text-sm font-semibold text-stone-900">{student.name}</span>
              </td>
              <td className="px-6 py-4">
                <div className={`flex items-center gap-1.5 ${student.attendance === 'Present' ? 'text-emerald-600' : 'text-red-600'}`}>
                  {student.attendance === 'Present' ? <CheckCircle size={14} /> : <XCircle size={14} />}
                  <span className="text-xs font-bold uppercase tracking-wider">{student.attendance}</span>
                </div>
              </td>
              <td className="px-6 py-4">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className={`font-bold ${student.attendance === 'Present' ? 'text-red-600 hover:bg-red-50' : 'text-emerald-600 hover:bg-emerald-50'}`}
                  onClick={() => toggleAttendance(student.id)}
                >
                  Mark {student.attendance === 'Present' ? 'Absent' : 'Present'}
                </Button>
              </td>
            </tr>
          ))}
        </Table>
      </Card>
    </div>
  );
}
