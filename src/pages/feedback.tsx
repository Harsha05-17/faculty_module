"use client";
import { useState } from "react";
import SidebarNavigation from "../components/SidebarNavigation";
import Topbar from "../components/Topbar";
import { Card } from "../components/Card";
import { BarChart, PieChart, Flame, Users } from "lucide-react";
import { BarChart as ReBarChart, Bar, XAxis, YAxis, Tooltip, PieChart as RePieChart, Pie, Cell, ResponsiveContainer } from "recharts";

export default function FeedbackPage() {
  const [feedback, setFeedback] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(true);
  // Mock GPT summary
  const gptSummary = {
    points: ["Faculty is approachable", "Needs improvement in assignment feedback", "Lectures are engaging"],
    tone: "Positive"
  };
  // Mock rating distribution
  const ratingData = [
    { rating: "5★", count: 32 },
    { rating: "4★", count: 18 },
    { rating: "3★", count: 7 },
    { rating: "2★", count: 3 },
    { rating: "1★", count: 2 },
  ];
  // Mock heatmap data
  const heatmapData = [
    { dept: "Physics", avg: 4.7 },
    { dept: "Maths", avg: 4.2 },
    { dept: "Chemistry", avg: 3.9 },
    { dept: "Arts", avg: 4.5 },
  ];
  const COLORS = ["#2563eb", "#60a5fa", "#f59e42", "#f43f5e", "#10b981"];

  return (
    <div className="bg-[#f7f9fb] min-h-screen flex flex-col">
      <Topbar title="Feedback" />
      <div className="flex flex-1">
        <SidebarNavigation collapsed={false} />
        <main className="flex-1 p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Student Feedback Input */}
          <Card className="flex flex-col gap-4">
            <h2 className="font-bold text-lg mb-2 flex items-center gap-2"><Users /> Student Feedback</h2>
            <textarea value={feedback} onChange={e => setFeedback(e.target.value)} rows={4} className="border rounded px-3 py-2 mb-2" placeholder="Enter feedback..." />
            <div className="flex items-center gap-2">
              <span>Anonymous</span>
              <input type="checkbox" checked={isAnonymous} onChange={e => setIsAnonymous(e.target.checked)} className="accent-primary w-5 h-5" />
            </div>
            <button className="px-4 py-1 bg-primary text-white rounded">Submit</button>
          </Card>
          {/* GPT Feedback Summary */}
          <Card className="flex flex-col gap-4">
            <h2 className="font-bold text-lg mb-2 flex items-center gap-2"><Flame /> GPT Feedback Summary</h2>
            <ul className="list-disc ml-6 text-gray-700">
              {gptSummary.points.map((p, idx) => (
                <li key={idx}>{p}</li>
              ))}
            </ul>
            <div className="mt-2 font-semibold text-primary">Overall Tone: {gptSummary.tone}</div>
          </Card>
          {/* Rating Distribution Chart */}
          <Card className="flex flex-col gap-4 items-center justify-center">
            <h2 className="font-bold text-lg mb-2 flex items-center gap-2"><BarChart /> Rating Distribution</h2>
            <ResponsiveContainer width="100%" height={180}>
              <ReBarChart data={ratingData}>
                <XAxis dataKey="rating" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#2563eb">
                  {ratingData.map((entry, idx) => (
                    <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Bar>
              </ReBarChart>
            </ResponsiveContainer>
          </Card>
          {/* Feedback Heatmap */}
          <Card className="flex flex-col gap-4 items-center justify-center">
            <h2 className="font-bold text-lg mb-2 flex items-center gap-2"><PieChart /> Feedback Heatmap</h2>
            <ResponsiveContainer width="100%" height={180}>
              <RePieChart>
                <Pie data={heatmapData} dataKey="avg" nameKey="dept" cx="50%" cy="50%" outerRadius={60} label>
                  {heatmapData.map((entry, idx) => (
                    <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </RePieChart>
            </ResponsiveContainer>
          </Card>
        </main>
      </div>
    </div>
  );
}
