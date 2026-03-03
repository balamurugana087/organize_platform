import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Button } from '../../components/UI';
import { Send, FileText, Calendar, MapPin, Users, AlertCircle } from 'lucide-react';
import { academicService } from '../../services/academicService';

export default function ClubProposalPage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    location: '',
    attendees: '',
    description: '',
    budget: '',
    club: 'Coding Club' // Normally from user context
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await academicService.submitProposal(formData);
      alert('Proposal submitted successfully for review!');
      navigate('/club/dashboard');
    } catch (error) {
      console.error('Error submitting proposal:', error);
      alert('Failed to submit proposal.');
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-stone-900">New Event Proposal</h1>
        <p className="text-stone-500">Submit a detailed plan for your club's upcoming activity.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-stone-700">Event Title</label>
                <div className="relative">
                  <FileText className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Annual Tech Symposium"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                    value={formData.title}
                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-stone-700">Proposed Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                  <input
                    type="date"
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                    value={formData.date}
                    onChange={e => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-stone-700">Location Preference</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Main Auditorium"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                    value={formData.location}
                    onChange={e => setFormData({ ...formData, location: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-stone-700">Expected Attendees</label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                  <input
                    type="number"
                    required
                    placeholder="e.g. 150"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                    value={formData.attendees}
                    onChange={e => setFormData({ ...formData, attendees: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-stone-700">Event Description</label>
              <textarea
                required
                rows={4}
                placeholder="Describe the event objectives, target audience, and key activities..."
                className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all resize-none"
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
              />
            </div>

            <div className="flex justify-end gap-4 pt-4">
              <Button variant="outline" type="button" disabled={isSubmitting}>Save Draft</Button>
              <Button type="submit" className="gap-2 px-8" disabled={isSubmitting}>
                <Send size={18} />
                {isSubmitting ? 'Submitting...' : 'Submit Proposal'}
              </Button>
            </div>
          </form>
        </Card>

        <div className="space-y-6">
          <Card className="p-6 bg-amber-50 border-amber-100">
            <div className="flex items-center gap-2 mb-4 text-amber-800">
              <AlertCircle size={20} />
              <h3 className="font-bold">Submission Rules</h3>
            </div>
            <ul className="space-y-3 text-sm text-amber-700">
              <li>• Submit at least 15 days in advance.</li>
              <li>• Ensure budget details are attached.</li>
              <li>• Check room availability in the calendar.</li>
              <li>• Faculty advisor approval is required.</li>
            </ul>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold text-stone-900 mb-4">Need Help?</h3>
            <p className="text-sm text-stone-500 mb-4">
              If you're unsure about the requirements, contact the Student Affairs office.
            </p>
            <Button variant="outline" className="w-full">View Documentation</Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
