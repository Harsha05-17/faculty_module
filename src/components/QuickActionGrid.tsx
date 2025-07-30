import { Upload, Calendar, BookOpen, UserPlus } from 'lucide-react';

const actions = [
  { label: 'Upload Paper', icon: <Upload />, href: '#' },
  { label: 'Schedule Interview', icon: <Calendar />, href: '#' },
  { label: 'Assign Course', icon: <BookOpen />, href: '#' },
  { label: 'Add Faculty', icon: <UserPlus />, href: '#' },
];

export default function QuickActionGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
      {actions.map(action => (
        <a key={action.label} href={action.href} className="bg-white dark:bg-[#1f2937] rounded-xl shadow flex flex-col items-center justify-center p-6 hover:bg-[#f7f9fb] dark:hover:bg-[#2563eb] transition-colors">
          <span className="text-2xl text-[#2563eb] mb-2">{action.icon}</span>
          <span className="text-gray-700 dark:text-white font-medium">{action.label}</span>
        </a>
      ))}
    </div>
  );
}
