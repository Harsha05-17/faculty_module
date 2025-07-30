"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import SidebarNavigation from "../components/SidebarNavigation";
import Topbar from "../components/Topbar";
import { Card } from "../components/Card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@radix-ui/react-tabs";
import { Upload, Users, Sparkles, BadgeCheck, BarChart } from "lucide-react";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar } from "recharts";

export default function MentorshipPage() {
  const [activeTab, setActiveTab] = useState("tracker");
  const [certFile, setCertFile] = useState<File | null>(null);
  const [mentees, setMentees] = useState([
    { name: "Amit Kumar", sessions: 5, notes: "Improved in Physics" },
    { name: "Priya Singh", sessions: 3, notes: "Needs help in Math" },
  ]);
  // Mock skill map data
  const skillData = [
    { skill: "Technical", value: 80 },
    { skill: "Pedagogical", value: 65 },
    { skill: "Communication", value: 75 },
    { skill: "Research", value: 60 },
    { skill: "Mentoring", value: 90 },
  ];
  // Mock timeline
  const timeline = [
    { date: "2025-06-01", event: "Started Mentoring" },
    { date: "2025-06-10", event: "First Session" },
    { date: "2025-07-01", event: "Skill Map Updated" },
    { date: "2025-07-15", event: "Certification Uploaded" },
  ];
  // Mock AI topic suggestions
  const aiTopics = [
    "Quantum Computing Basics",
    "Effective Pedagogy Techniques",
    "Research Paper Writing",
  ];

  return (
    <div className="bg-[#f7f9fb] min-h-screen flex flex-col">
      <Topbar title="Mentorship" />
      <div className="flex flex-1">
        <SidebarNavigation collapsed={false} />
        <main className="flex-1 p-8">
          <Card className="p-6">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="flex gap-4 mb-6">
                <TabsTrigger value="tracker" className="px-4 py-2 rounded bg-gray-100 data-[state=active]:bg-primary data-[state=active]:text-white flex items-center gap-2"><Users />Mentee Tracker</TabsTrigger>
                <TabsTrigger value="skillmap" className="px-4 py-2 rounded bg-gray-100 data-[state=active]:bg-primary data-[state=active]:text-white flex items-center gap-2"><BadgeCheck />Skill Map</TabsTrigger>
                <TabsTrigger value="timeline" className="px-4 py-2 rounded bg-gray-100 data-[state=active]:bg-primary data-[state=active]:text-white flex items-center gap-2"><BarChart />Timeline</TabsTrigger>
                <TabsTrigger value="topics" className="px-4 py-2 rounded bg-gray-100 data-[state=active]:bg-primary data-[state=active]:text-white flex items-center gap-2"><Sparkles />GPT Topics</TabsTrigger>
                <TabsTrigger value="cert" className="px-4 py-2 rounded bg-gray-100 data-[state=active]:bg-primary data-[state=active]:text-white flex items-center gap-2"><Upload />Certification</TabsTrigger>
              </TabsList>
              {/* Mentee Tracker Tab */}
              <TabsContent value="tracker">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                  <h2 className="font-bold text-lg mb-4">Mentee Tracker</h2>
                  <table className="min-w-full border rounded mb-4">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="p-2">Student</th>
                        <th className="p-2">Sessions</th>
                        <th className="p-2">Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mentees.map((m, idx) => (
                        <tr key={idx} className="border-t">
                          <td className="p-2">{m.name}</td>
                          <td className="p-2">{m.sessions}</td>
                          <td className="p-2">{m.notes}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <form className="flex gap-2">
                    <input type="text" placeholder="Student Name" className="border rounded px-3 py-1" />
                    <input type="number" placeholder="Sessions" className="border rounded px-3 py-1" />
                    <input type="text" placeholder="Notes" className="border rounded px-3 py-1" />
                    <button className="px-4 py-1 bg-primary text-white rounded">Add</button>
                  </form>
                </motion.div>
              </TabsContent>
              {/* Skill Map Tab */}
              <TabsContent value="skillmap">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                  <h2 className="font-bold text-lg mb-4">Skill Map</h2>
                  <div className="flex justify-center">
                    <RadarChart width={300} height={250} cx={150} cy={125} data={skillData}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="skill" />
                      <Radar name="Skills" dataKey="value" stroke="#2563eb" fill="#2563eb" fillOpacity={0.6} />
                    </RadarChart>
                  </div>
                </motion.div>
              </TabsContent>
              {/* Timeline Tab */}
              <TabsContent value="timeline">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                  <h2 className="font-bold text-lg mb-4">Mentoring Timeline</h2>
                  <ul className="timeline list-none ml-4">
                    {timeline.map((t, idx) => (
                      <li key={idx} className="mb-4 relative">
                        <span className="absolute -left-4 top-1 w-3 h-3 bg-primary rounded-full"></span>
                        <div className="ml-4">
                          <span className="font-semibold text-primary">{t.date}</span>
                          <span className="ml-2">{t.event}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </TabsContent>
              {/* GPT-based Topic Suggestions Tab */}
              <TabsContent value="topics">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                  <h2 className="font-bold text-lg mb-4">GPT Topic Suggestions</h2>
                  <ul className="list-disc ml-6 text-gray-700">
                    {aiTopics.map((topic, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <Sparkles className="text-primary" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </TabsContent>
              {/* Certification Upload Tab */}
              <TabsContent value="cert">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                  <h2 className="font-bold text-lg mb-4">Certification Upload</h2>
                  <input type="file" className="mb-2" onChange={e => setCertFile(e.target.files?.[0] || null)} />
                  {certFile && <span className="text-xs text-green-600">Uploaded: {certFile.name}</span>}
                  <div className="mt-2">
                    <span className="bg-primary text-white px-2 py-1 rounded-full text-xs">Status: {certFile ? "Uploaded" : "Pending"}</span>
                  </div>
                </motion.div>
              </TabsContent>
            </Tabs>
          </Card>
        </main>
      </div>
    </div>
  );
}
