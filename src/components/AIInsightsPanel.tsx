import { GraduationCap, AlertTriangle, FileWarning, Smile } from 'lucide-react';

export default function AIInsightsPanel() {
  return (
    <aside className="bg-white dark:bg-[#1f2937] rounded-xl shadow-lg p-6 w-full md:w-80 mb-8 md:mb-0">
      <h3 className="font-bold text-lg mb-4 text-[#2563eb]">AI Insights</h3>
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <GraduationCap className="text-green-500" />
          <span>Auto FDP Suggestions: <span className="font-semibold">2 upcoming</span></span>
        </div>
        <div className="flex items-center gap-2">
          <AlertTriangle className="text-yellow-500" />
          <span>Pending Reviews/Interviews: <span className="font-semibold">3 alerts</span></span>
        </div>
        <div className="flex items-center gap-2">
          <Smile className="text-blue-500" />
          <span>Feedback Sentiment: <span className="font-semibold">Positive</span></span>
        </div>
        <div className="flex items-center gap-2">
          <FileWarning className="text-red-500" />
          <span>Plagiarism Warning: <span className="font-semibold">1 flagged</span></span>
        </div>
      </div>
    </aside>
  );
}
