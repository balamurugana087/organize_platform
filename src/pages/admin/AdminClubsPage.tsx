import { useState } from 'react';
import { Card, Table, Button, Modal } from '../../components/UI';
import { Users, ShieldCheck, Clock, CheckCircle, XCircle, Eye } from 'lucide-react';

export default function AdminClubsPage() {
  const [pendingRequests, setPendingRequests] = useState([
    { id: 1, clubName: 'Robotics Club', coordinator: 'John Doe', registerNo: '2021CS001', description: 'Exploring the world of automation and robotics through hands-on projects and competitions.', email: 'john.doe@university.edu', department: 'Computer Science', memberCount: 0 },
    { id: 2, clubName: 'Literary Society', coordinator: 'Jane Smith', registerNo: '2021EN042', description: 'Promoting literature and creative writing among students through workshops and events.', email: 'jane.smith@university.edu', department: 'English', memberCount: 0 },
  ]);

  const [activeClubs] = useState([
    { id: 3, clubName: 'Coding Club', coordinator: 'Alex Johnson', members: 150, status: 'Active' },
    { id: 4, clubName: 'Sports Council', coordinator: 'Sarah Williams', members: 300, status: 'Active' },
    { id: 5, clubName: 'Arts Society', coordinator: 'Michael Brown', members: 85, status: 'Active' },
  ]);

  const [selectedClub, setSelectedClub] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleApprove = (id: number) => {
    setPendingRequests(prev => prev.filter(req => req.id !== id));
    setIsModalOpen(false);
    setSelectedClub(null);
  };

  const openViewModal = (club: any) => {
    setSelectedClub(club);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-stone-900">Club Management</h1>
        <p className="text-stone-500">Approve new club registrations and manage existing active clubs.</p>
      </div>

      <Card>
        <div className="p-6 border-b border-stone-100">
          <h2 className="text-lg font-bold text-stone-900 flex items-center gap-2">
            <Clock size={20} className="text-amber-500" />
            Pending Club Requests
          </h2>
        </div>
        <Table headers={['Club Details', 'Coordinator', 'Register No', 'Actions']}>
          {pendingRequests.map((req) => (
            <tr key={req.id} className="hover:bg-stone-50/50 transition-colors">
              <td className="px-6 py-4">
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-stone-900">{req.clubName}</span>
                  <span className="text-xs text-stone-500 line-clamp-1">{req.description}</span>
                </div>
              </td>
              <td className="px-6 py-4 text-sm text-stone-600">{req.coordinator}</td>
              <td className="px-6 py-4 text-sm text-stone-600">{req.registerNo}</td>
              <td className="px-6 py-4">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="gap-2 text-emerald-600 border-emerald-100 hover:bg-emerald-50"
                  onClick={() => openViewModal(req)}
                >
                  <Eye size={14} />
                  View Details
                </Button>
              </td>
            </tr>
          ))}
          {pendingRequests.length === 0 && (
            <tr>
              <td colSpan={4} className="px-6 py-8 text-center text-stone-400 text-sm">No pending club requests</td>
            </tr>
          )}
        </Table>
      </Card>

      <Card>
        <div className="p-6 border-b border-stone-100">
          <h2 className="text-lg font-bold text-stone-900 flex items-center gap-2">
            <ShieldCheck size={20} className="text-emerald-500" />
            Active Clubs
          </h2>
        </div>
        <Table headers={['Club Name', 'Coordinator', 'Members', 'Status']}>
          {activeClubs.map((club) => (
            <tr key={club.id} className="hover:bg-stone-50/50 transition-colors">
              <td className="px-6 py-4 text-sm font-semibold text-stone-900">{club.clubName}</td>
              <td className="px-6 py-4 text-sm text-stone-600">{club.coordinator}</td>
              <td className="px-6 py-4 text-sm text-stone-600">{club.members}</td>
              <td className="px-6 py-4">
                <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium">
                  {club.status}
                </span>
              </td>
            </tr>
          ))}
        </Table>
      </Card>

      {/* Club Details Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Club Registration Details"
      >
        {selectedClub && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Club Name</p>
                <p className="text-sm font-bold text-stone-900">{selectedClub.clubName}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Coordinator Name</p>
                <p className="text-sm font-bold text-stone-900">{selectedClub.coordinator}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Register Number</p>
                <p className="text-sm font-bold text-stone-900">{selectedClub.registerNo}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Coordinator Email</p>
                <p className="text-sm font-bold text-stone-900">{selectedClub.email}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Department</p>
                <p className="text-sm font-bold text-stone-900">{selectedClub.department}</p>
              </div>
            </div>
            
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Club Description</p>
              <p className="text-sm text-stone-600 leading-relaxed">{selectedClub.description}</p>
            </div>

            <div className="flex items-center gap-3 pt-6 border-t border-stone-100">
              <Button 
                className="flex-1 bg-emerald-600 hover:bg-emerald-700"
                onClick={() => handleApprove(selectedClub.id)}
              >
                Approve Club
              </Button>
              <Button 
                variant="outline"
                className="flex-1 text-red-600 border-red-100 hover:bg-red-50"
                onClick={() => handleApprove(selectedClub.id)}
              >
                Reject Request
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
