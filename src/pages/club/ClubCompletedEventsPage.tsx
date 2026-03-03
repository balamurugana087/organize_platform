import React from 'react';
import { Card, Table, Button } from '../../components/UI';
import { Search, Filter, CheckCircle, Download, ExternalLink } from 'lucide-react';

export default function ClubCompletedEventsPage() {
  const completedEvents = [
    { id: 1, title: 'Web Dev Bootcamp', date: '2024-01-15', attendees: 45, rating: '4.8/5', report: 'View Report' },
    { id: 2, title: 'Design Sprint', date: '2024-02-10', attendees: 30, rating: '4.5/5', report: 'View Report' },
    { id: 3, title: 'AI Ethics Seminar', date: '2023-12-05', attendees: 120, rating: '4.9/5', report: 'View Report' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Completed Events</h1>
          <p className="text-stone-500">Review past activities, attendee statistics, and feedback reports.</p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download size={18} />
          Export History
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-1">Total Events Conducted</p>
          <p className="text-3xl font-bold text-stone-900">12</p>
        </Card>
        <Card className="p-6">
          <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-1">Total Attendees</p>
          <p className="text-3xl font-bold text-emerald-600">450+</p>
        </Card>
        <Card className="p-6">
          <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-1">Avg. Satisfaction</p>
          <p className="text-3xl font-bold text-blue-600">4.7</p>
        </Card>
      </div>

      <Card>
        <div className="p-4 border-b border-stone-200 flex items-center justify-between bg-stone-50/50">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
            <input 
              type="text" 
              placeholder="Search past events..." 
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-stone-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
            />
          </div>
          <Button variant="outline" size="sm" className="gap-2">
            <Filter size={14} />
            Filter Year
          </Button>
        </div>
        <Table headers={['Event Title', 'Date', 'Attendees', 'Rating', 'Report']}>
          {completedEvents.map((event) => (
            <tr key={event.id} className="hover:bg-stone-50/50 transition-colors">
              <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-emerald-500" />
                  <span className="text-sm font-semibold text-stone-900">{event.title}</span>
                </div>
              </td>
              <td className="px-6 py-4 text-sm text-stone-600">{event.date}</td>
              <td className="px-6 py-4 text-sm text-stone-600 font-bold">{event.attendees}</td>
              <td className="px-6 py-4 text-sm text-emerald-600 font-bold">{event.rating}</td>
              <td className="px-6 py-4">
                <Button variant="ghost" size="sm" className="text-blue-600 hover:bg-blue-50 gap-2">
                  <ExternalLink size={14} />
                  {event.report}
                </Button>
              </td>
            </tr>
          ))}
        </Table>
      </Card>
    </div>
  );
}
