import { useEffect, useState } from 'react';
import { Card, Table, Button, Modal } from '../../components/UI';
import { CheckCircle, XCircle, Search, Filter, Calendar, Eye, Info } from 'lucide-react';
import { academicService } from '../../services/academicService';

export default function AdminEventsPage() {
  const [pendingEvents, setPendingEvents] = useState<any[]>([]);
  const [upcomingEvents, setUpcomingEvents] = useState<any[]>([]);

  useEffect(() => {
    const unsubscribe = academicService.subscribeToEvents((events) => {
      setPendingEvents(events.filter(e => e.status === 'Pending'));
      setUpcomingEvents(events.filter(e => e.status === 'Approved'));
    });
    return () => unsubscribe();
  }, []);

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

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-stone-900">Event Management</h1>
        <p className="text-stone-500">Review event proposals and view the upcoming event schedule.</p>
      </div>

      <Card>
        <div className="p-6 border-b border-stone-100">
          <h2 className="text-lg font-bold text-stone-900 flex items-center gap-2">
            <Filter size={20} className="text-emerald-500" />
            Pending Approvals
          </h2>
        </div>
        <Table headers={['Event Details', 'Club', 'Proposed Date', 'Actions']}>
          {pendingEvents.map((event) => (
            <tr key={event.id} className="hover:bg-stone-50/50 transition-colors">
              <td className="px-6 py-4">
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-stone-900">{event.title}</span>
                  <span className="text-xs text-stone-500 line-clamp-1">{event.description}</span>
                </div>
              </td>
              <td className="px-6 py-4 text-sm text-stone-600">{event.club}</td>
              <td className="px-6 py-4 text-sm text-stone-600">{event.date}</td>
              <td className="px-6 py-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 text-emerald-600 border-emerald-100 hover:bg-emerald-50"
                  onClick={() => openViewModal(event)}
                >
                  <Eye size={14} />
                  View Details
                </Button>
              </td>
            </tr>
          ))}
          {pendingEvents.length === 0 && (
            <tr>
              <td colSpan={4} className="px-6 py-8 text-center text-stone-400 text-sm">No pending event proposals</td>
            </tr>
          )}
        </Table>
      </Card>

      <Card>
        <div className="p-6 border-b border-stone-100">
          <h2 className="text-lg font-bold text-stone-900 flex items-center gap-2">
            <Calendar size={20} className="text-blue-500" />
            Upcoming Events
          </h2>
        </div>
        <Table headers={['Event Title', 'Club', 'Date', 'Location']}>
          {upcomingEvents.map((event) => (
            <tr key={event.id} className="hover:bg-stone-50/50 transition-colors">
              <td className="px-6 py-4 text-sm font-semibold text-stone-900">{event.title}</td>
              <td className="px-6 py-4 text-sm text-stone-600">{event.club}</td>
              <td className="px-6 py-4 text-sm text-stone-600">{event.date}</td>
              <td className="px-6 py-4 text-sm text-stone-600">{event.location}</td>
            </tr>
          ))}
        </Table>
      </Card>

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
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Expected Participants</p>
                <p className="text-sm font-bold text-stone-900">{selectedEvent.expectedParticipants}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Estimated Budget</p>
                <p className="text-sm font-bold text-stone-900">{selectedEvent.budget}</p>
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
                Approve Proposal
              </Button>
              <Button
                variant="outline"
                className="flex-1 text-red-600 border-red-100 hover:bg-red-50"
                onClick={() => handleStatusChange(selectedEvent.id, 'Rejected')}
              >
                Reject Proposal
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
