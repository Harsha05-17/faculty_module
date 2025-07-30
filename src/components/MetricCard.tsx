import { CardProps } from '../utils/types';

export default function MetricCard({ icon, label, value }: CardProps) {
  return (
    <div className="bg-white dark:bg-[#1f2937] rounded-2xl shadow-lg p-6 flex items-center gap-4 min-w-[180px]">
      <span className="text-3xl text-[#2563eb]">{icon}</span>
      <div>
        <div className="text-xl font-bold text-[#1e293b] dark:text-white">{value}</div>
        <div className="text-gray-500 dark:text-gray-300">{label}</div>
      </div>
    </div>
  );
}
