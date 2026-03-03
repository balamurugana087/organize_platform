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

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Admin Overview</h1>
          <p className="text-stone-500">Welcome back, here's what's happening today.</p>
        </div>
        <Button>Generate Report</Button>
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
                <td className="px-6 py-4 text-sm space-x-2">
                  <Button variant="primary" size="sm" className="bg-emerald-500 hover:bg-emerald-600">Approve</Button>
                  <Button variant="outline" size="sm" className="text-red-600 hover:bg-red-50">Reject</Button>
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
    </div>
  );
}
