import React, { useEffect, useState } from 'react';
import { Card, Button } from '../components/UI';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { academicService } from '../services/academicService';

export default function AcademicCalendarPage() {
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    const unsubscribe = academicService.subscribeToEvents((data) => {
      // Filter only approved events for the general calendar
      setEvents(data.filter(e => e.status === 'Approved'));
    });
    return () => unsubscribe();
  }, []);

  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const currentMonth = 2; // March
  const currentYear = 2024;


  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Academic Calendar</h1>
          <p className="text-stone-500">Stay updated with university events, exams, and holidays.</p>
        </div>
        <Button className="gap-2 bg-stone-900">
          <Plus size={18} />
          Add Event
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <Card className="lg:col-span-3 p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-stone-900">{months[currentMonth]} {currentYear}</h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="p-2"><ChevronLeft size={18} /></Button>
              <Button variant="outline" size="sm" className="p-2"><ChevronRight size={18} /></Button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-px bg-stone-100 border border-stone-100 rounded-2xl overflow-hidden">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="bg-stone-50 p-4 text-center text-xs font-bold text-stone-400 uppercase tracking-widest">
                {day}
              </div>
            ))}
            {Array.from({ length: 31 }).map((_, i) => {
              const day = i + 1;
              const dateStr = `2024-03-${day.toString().padStart(2, '0')}`;
              const dayEvents = events.filter(e => e.date === dateStr);

              return (
                <div key={i} className="bg-white p-4 min-h-[120px] hover:bg-stone-50 transition-colors group relative">
                  <span className="text-sm font-bold text-stone-900">{day}</span>
                  <div className="mt-2 space-y-1">
                    {dayEvents.map((event, idx) => (
                      <div key={idx} className={`text-[10px] p-1 rounded font-bold truncate ${event.type === 'Exam' ? 'bg-red-50 text-red-600' :
                        event.type === 'Event' ? 'bg-purple-50 text-purple-600' :
                          event.type === 'Workshop' ? 'bg-blue-50 text-blue-600' :
                            'bg-emerald-50 text-emerald-600'
                        }`}>
                        {event.title}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-bold text-stone-900 mb-4">Upcoming Events</h3>
            <div className="space-y-4">
              {events.map((event, idx) => (
                <div key={idx} className="flex gap-4 p-3 rounded-xl hover:bg-stone-50 transition-colors cursor-pointer">
                  <div className="text-center min-w-[40px]">
                    <p className="text-lg font-bold text-stone-900">{event.date.split('-')[2]}</p>
                    <p className="text-[10px] text-stone-400 font-bold uppercase">Mar</p>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-stone-900">{event.title}</p>
                    <p className="text-[10px] text-stone-400 font-bold uppercase">{event.type}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6 bg-emerald-600 text-white">
            <CalendarIcon className="mb-4 opacity-50" size={32} />
            <h3 className="text-lg font-bold mb-2">Sync Calendar</h3>
            <p className="text-xs text-emerald-100 leading-relaxed mb-4">
              Sync the academic calendar with your Google or Outlook calendar to never miss an update.
            </p>
            <Button className="w-full bg-white text-emerald-600 hover:bg-emerald-50">Sync Now</Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
