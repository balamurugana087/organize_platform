import { useState } from 'react';
import { Card, Table, Button, Modal } from '../../components/UI';
import { Calendar, Users, CheckCircle, ExternalLink, Search, Eye } from 'lucide-react';

export default function StudentEventsPage() {
  const events = [
    { id: 1, title: 'AI Workshop', club: 'AI Research Group', date: '2024-03-25', location: 'Seminar Hall A', status: 'Approved', description: 'Hands-on workshop on machine learning and neural networks.' },
    { id: 2, title: 'Hackathon 2024', club: 'Coding Club', date: '2024-04-02', location: 'Main Lab', status: 'Approved', description: '24-hour coding challenge to solve real-world problems.' },
    { id: 3, title: 'Startup Pitch', club: 'Entrepreneurship Cell', date: '2024-04-02', location: 'Auditorium', status: 'Approved', description: 'Pitch your business ideas to a panel of expert investors.' },
    { id: 4, title: 'Robotics Workshop', club: 'Robotics Club', date: '2024-03-20', location: 'Workshop B', status: 'Approved', description: 'Learn the basics of robotics and automation.' },
  ];

  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openViewModal = (event: any) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Campus Events</h1>
          <p className="text-stone-500">Discover and register for upcoming club activities and workshops.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6 bg-stone-900 text-white">
          <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-1">Total Events</p>
          <p className="text-3xl font-bold">24</p>
        </Card>
        <Card className="p-6">
          <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-1">Registered</p>
          <p className="text-3xl font-bold text-emerald-600">3</p>
        </Card>
        <Card className="p-6">
          <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-1">Upcoming Today</p>
          <p className="text-3xl font-bold text-blue-600">1</p>
        </Card>
        <Card className="p-6">
          <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-1">Club Credits</p>
          <p className="text-3xl font-bold text-purple-600">150</p>
        </Card>
      </div>

      <Card>
        <div className="p-4 border-b border-stone-200 flex items-center justify-between bg-stone-50/50">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
            <input 
              type="text" 
              placeholder="Search events..." 
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-stone-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
            />
          </div>
        </div>
        <Table headers={['Event Title', 'Club', 'Date & Location', 'Status', 'Action']}>
          {events.map((event) => (
            <tr key={event.id} className="hover:bg-stone-50/50 transition-colors">
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-stone-100 flex items-center justify-center text-stone-400">
                    <Calendar size={20} />
                  </div>
                  <span className="text-sm font-semibold text-stone-900">{event.title}</span>
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-2 text-sm text-stone-600">
                  <Users size={14} />
                  {event.club}
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="flex flex-col">
                  <span className="text-sm text-stone-800">{event.date}</span>
                  <span className="text-xs text-stone-400">{event.location}</span>
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-1.5 text-emerald-600">
                  <CheckCircle size={14} />
                  <span className="text-xs font-bold uppercase">Approved</span>
                </div>
              </td>
              <td className="px-6 py-4">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="gap-2 text-emerald-600 border-emerald-100 hover:bg-emerald-50"
                  onClick={() => openViewModal(event)}
                >
                  <Eye size={14} />
                  View
                </Button>
              </td>
            </tr>
          ))}
        </Table>
      </Card>

      {/* Event Details Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Event Details"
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
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Date</p>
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

            <div className="pt-6 border-t border-stone-100">
              <Button 
                className="w-full bg-emerald-600 hover:bg-emerald-700 gap-2"
                onClick={() => {
                  alert(`Registered for ${selectedEvent.title}`);
                  setIsModalOpen(false);
                }}
              >
                Register Now
                <ExternalLink size={14} />
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
