<<<<<<< HEAD
import { useEffect, useState } from 'react';
import { Card, Table, Button, Modal } from '../../components/UI';
import { Users, Calendar, CheckCircle, Clock, Eye } from 'lucide-react';
import { cn } from '../../utils/cn';
import { academicService } from '../../services/academicService';

export default function AdminDashboard() {
  const [pendingEvents, setPendingEvents] = useState<any[]>([]);
  const [allEvents, setAllEvents] = useState<any[]>([]);

  useEffect(() => {
    const unsubscribe = academicService.subscribeToEvents((events) => {
      setAllEvents(events);
      setPendingEvents(events.filter(e => e.status === 'Pending'));
    });
    return () => unsubscribe();
  }, []);

  const stats = [
    { label: 'Total Students', value: '2,450', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Pending Approvals', value: pendingEvents.length.toString(), icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Upcoming Events', value: allEvents.filter(e => e.status === 'Approved').length.toString(), icon: Calendar, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Active Clubs', value: '24', icon: CheckCircle, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      await academicService.updateEventStatus(id, newStatus);
      setIsModalOpen(false);
      setSelectedEvent(null);
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const openViewModal = (event: any) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };
=======
import { Card, Table, Button } from '../../components/UI';
import { Users, Calendar, CheckCircle, Clock } from 'lucide-react';
import { cn } from '../../utils/cn';

export default function AdminDashboard() {
  const stats = [
    { label: 'Total Students', value: '2,450', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Pending Approvals', value: '12', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Upcoming Events', value: '8', icon: Calendar, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Active Clubs', value: '24', icon: CheckCircle, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  const pendingEvents = [
    { id: 1, title: 'Tech Symposium 2024', club: 'Coding Club', date: '2024-04-15', status: 'Pending' },
    { id: 2, title: 'Annual Sports Meet', club: 'Sports Council', date: '2024-05-10', status: 'Pending' },
    { id: 3, title: 'Cultural Night', club: 'Arts Society', date: '2024-04-20', status: 'Pending' },
  ];
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Admin Overview</h1>
          <p className="text-stone-500">Welcome back, here's what's happening today.</p>
        </div>
<<<<<<< HEAD
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2" onClick={() => window.location.href = '/calendar'}>
            <Calendar size={18} />
            Academic Calendar
          </Button>
          <Button>Generate Report</Button>
        </div>
=======
        <Button>Generate Report</Button>
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-6">
            <div className="flex items-center gap-4">
              <div className={cn('p-3 rounded-xl', stat.bg, stat.color)}>
                <stat.icon size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-stone-500">{stat.label}</p>
                <p className="text-2xl font-bold text-stone-900">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between">
            <h3 className="font-semibold text-stone-900">Recent Event Proposals</h3>
            <Button variant="ghost" size="sm">View All</Button>
          </div>
          <Table headers={['Event Title', 'Club', 'Date', 'Actions']}>
            {pendingEvents.map((event) => (
              <tr key={event.id}>
                <td className="px-6 py-4 text-sm font-medium text-stone-900">{event.title}</td>
                <td className="px-6 py-4 text-sm text-stone-500">{event.club}</td>
                <td className="px-6 py-4 text-sm text-stone-500">{event.date}</td>
<<<<<<< HEAD
                <td className="px-6 py-4 text-sm">
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-emerald-600 border-emerald-100 hover:bg-emerald-50"
                    onClick={() => openViewModal(event)}
                  >
                    View
                  </Button>
=======
                <td className="px-6 py-4 text-sm space-x-2">
                  <Button variant="primary" size="sm" className="bg-emerald-500 hover:bg-emerald-600">Approve</Button>
                  <Button variant="outline" size="sm" className="text-red-600 hover:bg-red-50">Reject</Button>
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
                </td>
              </tr>
            ))}
          </Table>
        </Card>

        <Card>
          <div className="px-6 py-4 border-b border-stone-200">
            <h3 className="font-semibold text-stone-900">System Logs</h3>
          </div>
          <div className="p-6 space-y-4">
            {[
              { msg: 'Seating generated for Exam A', time: '2h ago' },
              { msg: 'New event proposal: Tech Fest', time: '4h ago' },
              { msg: 'User Admin logged in', time: '5h ago' },
              { msg: 'Database backup completed', time: '1d ago' },
            ].map((log, i) => (
              <div key={i} className="flex items-start gap-3 pb-4 border-b border-stone-100 last:border-0 last:pb-0">
                <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                <div>
                  <p className="text-sm text-stone-800">{log.msg}</p>
                  <p className="text-xs text-stone-400">{log.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
<<<<<<< HEAD

      {/* Event Details Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Event Proposal Details"
      >
        {selectedEvent && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Event Title</p>
                <p className="text-sm font-bold text-stone-900">{selectedEvent.title}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Club Name</p>
                <p className="text-sm font-bold text-stone-900">{selectedEvent.club}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Proposed Date</p>
                <p className="text-sm font-bold text-stone-900">{selectedEvent.date}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Location</p>
                <p className="text-sm font-bold text-stone-900">{selectedEvent.location}</p>
              </div>
            </div>

            <div className="space-y-1">
              <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Description</p>
              <p className="text-sm text-stone-600 leading-relaxed">{selectedEvent.description}</p>
            </div>

            <div className="flex items-center gap-3 pt-6 border-t border-stone-100">
              <Button
                className="flex-1 bg-emerald-600 hover:bg-emerald-700"
                onClick={() => handleStatusChange(selectedEvent.id, 'Approved')}
              >
                Approve
              </Button>
              <Button
                variant="outline"
                className="flex-1 text-red-600 border-red-100 hover:bg-red-50"
                onClick={() => handleStatusChange(selectedEvent.id, 'Rejected')}
              >
                Reject
              </Button>
            </div>
          </div>
        )}
      </Modal>
=======
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
    </div>
  );
}
