import { useState } from 'react';
import { Card, Table, Button, Modal } from '../../components/UI';
import { Search, Filter, Clock, CheckCircle, XCircle, MoreVertical, Eye } from 'lucide-react';

export default function ClubListPage() {
  const proposals = [
    { id: 1, title: 'Robotics Workshop', date: '2024-03-20', status: 'Approved', budget: '$200', room: 'Workshop B', description: 'A hands-on workshop on building basic robots.' },
    { id: 2, title: 'Debate Championship', date: '2024-04-05', status: 'Pending', budget: '$150', room: 'Seminar Hall', description: 'Inter-college debate competition on current affairs.' },
    { id: 3, title: 'Music Fest', date: '2024-05-12', status: 'Rejected', budget: '$1200', room: 'Auditorium', description: 'Annual music festival featuring student bands.' },
    { id: 4, title: 'Coding Hackathon', date: '2024-04-02', status: 'Approved', budget: '$500', room: 'Main Lab', description: '24-hour coding challenge for students.' },
    { id: 5, title: 'Startup Pitch', date: '2024-04-02', status: 'Rejected', budget: '$300', room: 'Auditorium', description: 'Pitching business ideas to a panel of judges.' },
  ];

  const [selectedProposal, setSelectedProposal] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Approved': return (
        <div className="flex items-center gap-1.5 text-emerald-600">
          <CheckCircle size={14} />
          <span className="text-xs font-bold uppercase tracking-wider">Approved</span>
        </div>
      );
      case 'Rejected': return (
        <div className="flex items-center gap-1.5 text-red-600">
          <XCircle size={14} />
          <span className="text-xs font-bold uppercase tracking-wider">Rejected</span>
        </div>
      );
      default: return (
        <div className="flex items-center gap-1.5 text-amber-600">
          <Clock size={14} />
          <span className="text-xs font-bold uppercase tracking-wider">Pending</span>
        </div>
      );
    }
  };

  const openViewModal = (proposal: any) => {
    setSelectedProposal(proposal);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">My Proposals</h1>
          <p className="text-stone-500">Track the status of your event submissions and view feedback.</p>
        </div>
        <Button variant="outline" className="gap-2">
          <Filter size={18} />
          Filter Status
        </Button>
      </div>

      <Card>
        <div className="p-4 border-b border-stone-200 flex items-center justify-between bg-stone-50/50">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
            <input 
              type="text" 
              placeholder="Search proposals..." 
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-stone-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
            />
          </div>
        </div>
        <Table headers={['Event Title', 'Proposed Date', 'Budget', 'Location', 'Status', 'Actions']}>
          {proposals.map((p) => (
            <tr key={p.id} className="hover:bg-stone-50/50 transition-colors">
              <td className="px-6 py-4">
                <span className="text-sm font-semibold text-stone-900">{p.title}</span>
              </td>
              <td className="px-6 py-4 text-sm text-stone-600">{p.date}</td>
              <td className="px-6 py-4 text-sm text-stone-600 font-mono">{p.budget}</td>
              <td className="px-6 py-4 text-sm text-stone-600">{p.room}</td>
              <td className="px-6 py-4">
                {getStatusBadge(p.status)}
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="gap-2 text-emerald-600 hover:bg-emerald-50"
                    onClick={() => openViewModal(p)}
                  >
                    <Eye size={14} />
                    View
                  </Button>
                  <button className="p-2 text-stone-400 hover:text-stone-600">
                    <MoreVertical size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </Table>
      </Card>

      {/* Proposal Details Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Proposal Details"
      >
        {selectedProposal && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Event Title</p>
                <p className="text-sm font-bold text-stone-900">{selectedProposal.title}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Status</p>
                <div className="pt-1">{getStatusBadge(selectedProposal.status)}</div>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Proposed Date</p>
                <p className="text-sm font-bold text-stone-900">{selectedProposal.date}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Location</p>
                <p className="text-sm font-bold text-stone-900">{selectedProposal.room}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Budget</p>
                <p className="text-sm font-bold text-stone-900">{selectedProposal.budget}</p>
              </div>
            </div>
            
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Description</p>
              <p className="text-sm text-stone-600 leading-relaxed">{selectedProposal.description}</p>
            </div>

            {selectedProposal.status === 'Rejected' && (
              <div className="p-4 bg-red-50 rounded-xl border border-red-100">
                <p className="text-xs font-bold text-red-600 uppercase mb-1">Feedback from Admin</p>
                <p className="text-sm text-red-700">Budget exceeds current club allocation. Please revise and resubmit.</p>
              </div>
            )}

            <div className="pt-6 border-t border-stone-100">
              <Button 
                variant="outline"
                className="w-full"
                onClick={() => setIsModalOpen(false)}
              >
                Close Details
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
