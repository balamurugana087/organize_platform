import React, { useState } from 'react';
import { Card, Table, Button } from '../../components/UI';
import { FileText, CheckCircle, Calendar, ChevronRight } from 'lucide-react';

export default function AdminExamsPage() {
  const [department, setDepartment] = useState('');
  const [semester, setSemester] = useState('');
  const [showTimetable, setShowTimetable] = useState(false);
  const [examDates, setExamDates] = useState<Record<string, string>>({});

  const subjects = [
    { code: 'CS801', name: 'Artificial Intelligence' },
    { code: 'CS802', name: 'Cloud Computing' },
    { code: 'CS803', name: 'Cyber Security' },
    { code: 'CS804', name: 'Mobile Computing' },
  ];

  const examsToApprove = [
    { id: 1, name: 'End Semester - May 2024', dept: 'Computer Science', status: 'Pending' },
    { id: 2, name: 'Supplementary - June 2024', dept: 'Information Technology', status: 'Pending' },
  ];

  const handleDateChange = (code: string, date: string) => {
    setExamDates(prev => ({ ...prev, [code]: date }));
  };

  const handleSubmitTimetable = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Timetable submitted for approval!');
    setShowTimetable(false);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-stone-900">Exam Management</h1>
        <p className="text-stone-500">Approve timetables and hall tickets for upcoming examinations.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Approve Timetable */}
        <Card className="flex flex-col">
          <div className="p-6 border-b border-stone-100">
            <h2 className="text-lg font-bold text-stone-900 flex items-center gap-2">
              <Calendar size={20} className="text-emerald-500" />
              Approve Timetable
            </h2>
          </div>
          <div className="p-6 space-y-6 flex-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">Department</label>
                <select 
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl border border-stone-200 outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                >
                  <option value="">Select Dept</option>
                  <option value="CS">Computer Science</option>
                  <option value="IT">Information Technology</option>
                  <option value="ECE">Electronics & Comm</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">Year/Sem</label>
                <select 
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl border border-stone-200 outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                >
                  <option value="">Select Sem</option>
                  <option value="1">1st Semester</option>
                  <option value="2">2nd Semester</option>
                  <option value="3">3rd Semester</option>
                  <option value="4">4th Semester</option>
                </select>
              </div>
            </div>

            <Button 
              className="w-full" 
              disabled={!department || !semester}
              onClick={() => setShowTimetable(true)}
            >
              Fetch Subjects
            </Button>

            {showTimetable && (
              <form onSubmit={handleSubmitTimetable} className="space-y-4 pt-4 border-t border-stone-100">
                <p className="text-sm font-bold text-stone-700">Set Exam Dates:</p>
                <div className="space-y-3">
                  {subjects.map((sub) => (
                    <div key={sub.code} className="flex items-center justify-between p-3 bg-stone-50 rounded-xl border border-stone-100">
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-stone-400">{sub.code}</span>
                        <span className="text-sm font-semibold text-stone-900">{sub.name}</span>
                      </div>
                      <input 
                        type="date" 
                        required
                        value={examDates[sub.code] || ''}
                        onChange={(e) => handleDateChange(sub.code, e.target.value)}
                        className="px-3 py-1.5 rounded-lg border border-stone-200 text-xs outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  ))}
                </div>
                <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700">Submit Timetable</Button>
              </form>
            )}
          </div>
        </Card>

        {/* Approve Hall Tickets */}
        <Card className="flex flex-col">
          <div className="p-6 border-b border-stone-100">
            <h2 className="text-lg font-bold text-stone-900 flex items-center gap-2">
              <FileText size={20} className="text-blue-500" />
              Approve Hall Tickets
            </h2>
          </div>
          <div className="flex-1">
            <Table headers={['Exam Name', 'Department', 'Action']}>
              {examsToApprove.map((exam) => (
                <tr key={exam.id} className="hover:bg-stone-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-stone-900">{exam.name}</span>
                      <span className="text-xs text-stone-400">Status: {exam.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-stone-600">{exam.dept}</td>
                  <td className="px-6 py-4">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="text-emerald-600 hover:bg-emerald-50 border-emerald-100"
                      onClick={() => alert(`Approved hall tickets for ${exam.name}`)}
                    >
                      Approve
                    </Button>
                  </td>
                </tr>
              ))}
            </Table>
          </div>
        </Card>
      </div>
    </div>
  );
}
