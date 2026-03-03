import { useState } from 'react';
import { Card, Button } from '../../components/UI';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';
import { cn } from '../../utils/cn';

export default function AdminCalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);
  
  const calendarDays = eachDayOfInterval({
    start: startDate,
    end: endDate,
  });

  const events = [
    { date: new Date(2024, 3, 10), title: 'Exam Period Starts', type: 'academic' },
    { date: new Date(2024, 3, 15), title: 'Tech Symposium', type: 'event' },
    { date: new Date(2024, 3, 20), title: 'Cultural Night', type: 'event' },
    { date: new Date(2024, 3, 25), title: 'AI Workshop', type: 'event' },
  ];

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Academic Calendar</h1>
          <p className="text-stone-500">Manage key dates, holidays, and campus events.</p>
        </div>
        <Button className="gap-2">
          <Plus size={18} />
          Add Event
        </Button>
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold text-stone-900">
            {format(currentDate, 'MMMM yyyy')}
          </h2>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={prevMonth}>
              <ChevronLeft size={20} />
            </Button>
            <Button variant="outline" size="sm" onClick={nextMonth}>
              <ChevronRight size={20} />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-px bg-stone-200 border border-stone-200 rounded-xl overflow-hidden">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="bg-stone-50 py-3 text-center text-xs font-bold text-stone-500 uppercase tracking-wider">
              {day}
            </div>
          ))}
          
          {calendarDays.map((day, i) => {
            const dayEvents = events.filter(e => isSameDay(e.date, day));
            const isToday = isSameDay(day, new Date());
            const isCurrentMonth = isSameMonth(day, monthStart);

            return (
              <div 
                key={i} 
                className={cn(
                  "min-h-[120px] bg-white p-2 transition-colors hover:bg-stone-50/50",
                  !isCurrentMonth && "bg-stone-50/30 text-stone-300"
                )}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className={cn(
                    "text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full",
                    isToday && "bg-emerald-500 text-white shadow-sm"
                  )}>
                    {format(day, 'd')}
                  </span>
                </div>
                <div className="space-y-1">
                  {dayEvents.map((event, idx) => (
                    <div 
                      key={idx}
                      className={cn(
                        "text-[10px] px-2 py-1 rounded-md font-medium truncate",
                        event.type === 'academic' ? "bg-blue-100 text-blue-700" : "bg-emerald-100 text-emerald-700"
                      )}
                    >
                      {event.title}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
