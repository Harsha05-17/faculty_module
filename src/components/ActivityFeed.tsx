import { User, Calendar, BookOpen, Upload } from 'lucide-react';

const activities = [
  { icon: <User />, text: 'Dr. Sharma added to Physics department', time: '2m ago' },
  { icon: <Calendar />, text: 'Interview scheduled for Prof. Singh', time: '10m ago' },
  { icon: <BookOpen />, text: 'Course assigned to Dr. Patel', time: '1h ago' },
  { icon: <Upload />, text: 'Research paper uploaded by Dr. Rao', time: '2h ago' },
];

export default function ActivityFeed() {
  return (
    <div className="bg-white dark:bg-[#1f2937] rounded-xl shadow p-6 mt-8 overflow-y-auto max-h-48">
      <h3 className="font-bold text-lg mb-4 text-[#2563eb]">Recent Activity</h3>
      <ul className="space-y-3">
        {activities.map((a, i) => (
          <li key={i} className="flex items-center gap-3 text-gray-700 dark:text-white">
            <span className="text-xl text-[#2563eb]">{a.icon}</span>
            <span>{a.text}</span>
            <span className="ml-auto text-xs text-gray-400">{a.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
