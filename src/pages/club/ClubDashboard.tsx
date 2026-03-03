<<<<<<< HEAD
import { useEffect, useState } from 'react';
import { Card, Table, Button } from '../../components/UI';
import { PlusCircle, FileText, Clock, CheckCircle, XCircle, Calendar, ArrowRight } from 'lucide-react';
import { academicService } from '../../services/academicService';

export default function ClubDashboard() {
  const [proposals, setProposals] = useState<any[]>([]);

  useEffect(() => {
    const unsubscribe = academicService.subscribeToEvents((events) => {
      setProposals(events);
    });
    return () => unsubscribe();
  }, []);

  const completedEvents = [
    { id: 1, title: 'Web Dev Bootcamp', date: '2024-01-15', attendees: 45 },
    { id: 2, title: 'Design Sprint', date: '2024-02-10', attendees: 30 },
=======
import { Card, Table, Button } from '../../components/UI';
import { PlusCircle, FileText, Clock, CheckCircle, XCircle } from 'lucide-react';

export default function ClubDashboard() {
  const proposals = [
    { id: 1, title: 'Robotics Workshop', date: '2024-03-20', status: 'Approved' },
    { id: 2, title: 'Debate Championship', date: '2024-04-05', status: 'Pending' },
    { id: 3, title: 'Music Fest', date: '2024-05-12', status: 'Rejected' },
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Approved': return <CheckCircle size={16} className="text-emerald-500" />;
      case 'Pending': return <Clock size={16} className="text-amber-500" />;
      case 'Rejected': return <XCircle size={16} className="text-red-500" />;
      default: return null;
    }
  };

<<<<<<< HEAD

=======
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Club Coordinator Portal</h1>
          <p className="text-stone-500">Manage your club events and track proposal statuses.</p>
        </div>
<<<<<<< HEAD
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2" onClick={() => window.location.href = '/calendar'}>
            <Calendar size={18} />
            Academic Calendar
          </Button>
          <Button className="gap-2">
            <PlusCircle size={18} />
            New Event Proposal
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <div className="px-6 py-4 border-b border-stone-200">
              <h3 className="font-semibold text-stone-900">My Proposals</h3>
            </div>
            <Table headers={['Event Title', 'Proposed Date', 'Status', 'Action']}>
              {proposals.map((p) => (
                <tr key={p.id}>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-stone-900">{p.title}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-stone-600">{p.date}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(p.status)}
                      <span className="text-sm font-medium">{p.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Button variant="ghost" size="sm">Edit</Button>
                  </td>
                </tr>
              ))}
            </Table>
          </Card>

          <Card>
            <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between">
              <h3 className="font-semibold text-stone-900">Completed Events</h3>
              <Button variant="ghost" size="sm" className="text-emerald-600 gap-2">
                View All
                <ArrowRight size={14} />
              </Button>
            </div>
            <Table headers={['Event Title', 'Date', 'Attendees']}>
              {completedEvents.map((e) => (
                <tr key={e.id}>
                  <td className="px-6 py-4 text-sm font-medium text-stone-900">{e.title}</td>
                  <td className="px-6 py-4 text-sm text-stone-500">{e.date}</td>
                  <td className="px-6 py-4 text-sm text-stone-500">{e.attendees}</td>
                </tr>
              ))}
            </Table>
          </Card>
        </div>
=======
        <Button className="gap-2">
          <PlusCircle size={18} />
          New Event Proposal
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <div className="px-6 py-4 border-b border-stone-200">
            <h3 className="font-semibold text-stone-900">My Proposals</h3>
          </div>
          <Table headers={['Event Title', 'Proposed Date', 'Status', 'Action']}>
            {proposals.map((p) => (
              <tr key={p.id}>
                <td className="px-6 py-4">
                  <p className="text-sm font-medium text-stone-900">{p.title}</p>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-stone-600">{p.date}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(p.status)}
                    <span className="text-sm font-medium">{p.status}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <Button variant="ghost" size="sm">Edit</Button>
                </td>
              </tr>
            ))}
          </Table>
        </Card>
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef

        <Card className="p-6 space-y-6">
          <h3 className="font-semibold text-stone-900 border-b border-stone-100 pb-2">Quick Stats</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-stone-500">Total Proposals</span>
<<<<<<< HEAD
              <span className="text-lg font-bold text-stone-900">{proposals.length}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-stone-500">Approved</span>
              <span className="text-lg font-bold text-emerald-600">{proposals.filter(p => p.status === 'Approved').length}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-stone-500">Pending</span>
              <span className="text-lg font-bold text-amber-600">{proposals.filter(p => p.status === 'Pending').length}</span>
            </div>
          </div>

=======
              <span className="text-lg font-bold text-stone-900">12</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-stone-500">Approved</span>
              <span className="text-lg font-bold text-emerald-600">8</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-stone-500">Pending</span>
              <span className="text-lg font-bold text-amber-600">3</span>
            </div>
          </div>
          
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
          <div className="pt-4">
            <div className="p-4 bg-stone-50 rounded-xl border border-stone-100">
              <div className="flex items-center gap-3 mb-3">
                <FileText size={18} className="text-stone-400" />
                <p className="text-xs font-bold text-stone-500 uppercase tracking-wider">Guidelines</p>
              </div>
              <p className="text-xs text-stone-600 leading-relaxed">
                Submit proposals at least 15 days before the event date. Include budget estimates and room requirements.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
