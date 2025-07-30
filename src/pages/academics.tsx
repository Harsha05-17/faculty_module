"use client";
import React, { useState } from "react";
import Layout from "@/components/Layout";
import { Card, Button, Input, Select, SelectTrigger, SelectContent, SelectItem } from "@/components/ui";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@radix-ui/react-tabs";
import { Upload, BookOpen, CalendarDays, Users, FileText, Smile, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

export default function AcademicsPage() {
  const [activeTab, setActiveTab] = useState("course");
  const [notesFiles, setNotesFiles] = useState<File[]>([]);
  const [assignmentFiles, setAssignmentFiles] = useState<File[]>([]);
  const [submissions, setSubmissions] = useState([
    { name: "Assignment1.pdf", student: "Amit Kumar", date: "2025-07-20" },
    { name: "Assignment2.docx", student: "Priya Singh", date: "2025-07-21" },
  ]);

  // Mock timetable data
  const timetable = [
    { day: "Mon", slots: ["Physics", "Maths", "", "Research"] },
    { day: "Tue", slots: ["", "Physics", "Mentoring", "Maths"] },
    { day: "Wed", slots: ["Research", "", "Physics", "Maths"] },
    { day: "Thu", slots: ["Physics", "Maths", "", "Mentoring"] },
    { day: "Fri", slots: ["", "Physics", "Maths", "Research"] },
  ];

  // Dashboard-style summary metrics
  const summary = [
    { label: "Courses", value: 5, icon: <BookOpen className="text-blue-500" /> },
    { label: "Assignments", value: 12, icon: <Upload className="text-purple-500" /> },
    { label: "Lecture Notes", value: 8, icon: <FileText className="text-green-500" /> },
    { label: "Substitutes", value: 2, icon: <Users className="text-yellow-500" /> },
  ];
  const quickActions = [
    { label: "Upload Notes", icon: <FileText />, href: "#notes" },
    { label: "Allocate Course", icon: <BookOpen />, href: "#course" },
    { label: "Assign Substitute", icon: <Users />, href: "#substitute" },
    { label: "Upload Assignment", icon: <Upload />, href: "#assignment" },
  ];

  return (
    <Layout title="Academics">
      {/* Welcome Banner */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <Card className="mb-8 bg-white text-gray-900 flex flex-col md:flex-row items-center justify-between p-8 shadow-xl rounded-3xl border-0">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-2 tracking-tight drop-shadow">Academics Hub</h1>
            <p className="text-xl md:text-2xl opacity-90 font-medium">All your courses, notes, assignments, and planning in one beautiful place.</p>
          </div>
          <GraduationCap className="text-7xl md:text-8xl opacity-90 drop-shadow-lg" />
        </Card>
      </motion.div>
      {/* Summary Cards */}
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {summary.map((m, i) => (
          <Card key={i} className="flex flex-col items-center justify-center bg-white border-0 shadow-lg rounded-2xl hover:scale-105 hover:shadow-2xl transition-transform">
            <span className="text-4xl mb-2 drop-shadow-lg">{m.icon}</span>
            <span className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-1 tracking-tight">{m.label}</span>
            <span className="text-2xl font-bold text-[#2563eb] dark:text-blue-400">{m.value}</span>
          </Card>
        ))}
      </motion.div>
      {/* Quick Actions */}
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-8">
        {quickActions.map((action, i) => (
          <Button
            key={i}
            className="bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white rounded-xl shadow-lg flex flex-col items-center justify-center p-6 hover:from-blue-600 hover:to-indigo-600 transition-colors font-semibold text-lg border-0"
            onClick={() => {
              const el = document.querySelector(action.href);
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <span className="text-2xl mb-2 drop-shadow-lg">{action.icon}</span>
            {action.label}
          </Button>
        ))}
      </motion.div>
      {/* Main Tabs Section */}
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <Card className="p-8 col-span-2 bg-white/90 dark:bg-gray-900/90 border-0 shadow-xl rounded-3xl">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="flex gap-4 mb-6">
              <TabsTrigger value="course" className="px-4 py-2 rounded bg-gray-100 data-[state=active]:bg-primary data-[state=active]:text-white flex items-center gap-2"><BookOpen />Course Allocation</TabsTrigger>
              <TabsTrigger value="timetable" className="px-4 py-2 rounded bg-gray-100 data-[state=active]:bg-primary data-[state=active]:text-white flex items-center gap-2"><CalendarDays />Timetable</TabsTrigger>
              <TabsTrigger value="notes" className="px-4 py-2 rounded bg-gray-100 data-[state=active]:bg-primary data-[state=active]:text-white flex items-center gap-2"><FileText />Lecture Notes</TabsTrigger>
              <TabsTrigger value="substitute" className="px-4 py-2 rounded bg-gray-100 data-[state=active]:bg-primary data-[state=active]:text-white flex items-center gap-2"><Users />Substitute Planner</TabsTrigger>
              <TabsTrigger value="assignment" className="px-4 py-2 rounded bg-gray-100 data-[state=active]:bg-primary data-[state=active]:text-white flex items-center gap-2"><Upload />Assignments</TabsTrigger>
            </TabsList>
            {/* Course Allocation Tab */}
            <TabsContent value="course">
              <div className="max-w-lg">
                <h2 className="font-bold text-lg mb-4 flex items-center gap-2 text-[#2563eb]"><BookOpen /> Course Allocation</h2>
                <form className="flex flex-col gap-3">
                  <Select>
                    <SelectTrigger className="w-full">Select Subject</SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Physics">Physics</SelectItem>
                      <SelectItem value="Maths">Maths</SelectItem>
                      <SelectItem value="Chemistry">Chemistry</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select>
                    <SelectTrigger className="w-full">Select Semester</SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Semester 1">Semester 1</SelectItem>
                      <SelectItem value="Semester 2">Semester 2</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select>
                    <SelectTrigger className="w-full">Select Department</SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Dept. Science">Dept. Science</SelectItem>
                      <SelectItem value="Dept. Arts">Dept. Arts</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button className="bg-[#2563eb] text-white px-4 py-2 rounded shadow hover:bg-blue-600 transition">Allocate</Button>
                </form>
              </div>
            </TabsContent>
            {/* Timetable Tab */}
            <TabsContent value="timetable">
              <h2 className="font-bold text-lg mb-4 flex items-center gap-2 text-[#2563eb]"><CalendarDays /> Weekly Timetable</h2>
              <div className="overflow-x-auto">
                <Card className="p-0 rounded-xl shadow-lg">
                  <table className="min-w-full rounded-xl overflow-hidden">
                    <thead>
                      <tr className="bg-blue-50 dark:bg-blue-950">
                        <th className="p-3">Day</th>
                        <th className="p-3">8-10</th>
                        <th className="p-3">10-12</th>
                        <th className="p-3">12-2</th>
                        <th className="p-3">2-4</th>
                      </tr>
                    </thead>
                    <tbody>
                      {timetable.map((row) => (
                        <tr key={row.day} className="border-t hover:bg-blue-100 dark:hover:bg-blue-900 transition">
                          <td className="p-3 font-semibold">{row.day}</td>
                          {row.slots.map((slot, idx) => (
                            <td key={idx} className="p-3">{slot || "-"}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </Card>
              </div>
            </TabsContent>
            {/* Lecture Notes Tab */}
            <TabsContent value="notes">
              <h2 className="font-bold text-lg mb-4 flex items-center gap-2 text-[#2563eb]"><FileText /> Lecture Notes Upload</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-4 flex-1">
                  <Input type="file" multiple className="mb-2" onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNotesFiles(Array.from(e.target.files || []))} />
                  <ul className="text-sm text-gray-700">
                    {notesFiles.map((file, idx) => (
                      <li key={idx}>{file.name}</li>
                    ))}
                  </ul>
                </Card>
                <Card className="p-4 flex-1">
                  <h3 className="font-semibold mb-2">Subject Folders</h3>
                  <ul className="list-disc ml-6 text-gray-700">
                    <li>Physics</li>
                    <li>Maths</li>
                    <li>Chemistry</li>
                  </ul>
                </Card>
              </div>
            </TabsContent>
            {/* Substitute Planner Tab */}
            <TabsContent value="substitute">
              <h2 className="font-bold text-lg mb-4 flex items-center gap-2 text-[#2563eb]"><Users /> Substitute Class Planner</h2>
              <form className="flex flex-col gap-3 max-w-lg">
                <Input type="text" placeholder="Faculty on Leave" />
                <Input type="date" />
                <Select>
                  <SelectTrigger className="w-full">Assign Replacement</SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Dr. Sharma">Dr. Sharma</SelectItem>
                    <SelectItem value="Prof. Singh">Prof. Singh</SelectItem>
                  </SelectContent>
                </Select>
                <Button className="bg-[#2563eb] text-white px-4 py-2 rounded shadow hover:bg-blue-600 transition">Assign Substitute</Button>
              </form>
            </TabsContent>
            {/* Assignment Tab */}
            <TabsContent value="assignment">
              <h2 className="font-bold text-lg mb-4 flex items-center gap-2 text-[#2563eb]"><Upload /> Assignment Upload & Submissions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-4 flex-1">
                  <Input type="file" multiple className="mb-2" onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAssignmentFiles(Array.from(e.target.files || []))} />
                  <ul className="text-sm text-gray-700">
                    {assignmentFiles.map((file, idx) => (
                      <li key={idx}>{file.name}</li>
                    ))}
                  </ul>
                </Card>
                <Card className="p-4 flex-1">
                  <h3 className="font-semibold mb-2">View Submissions</h3>
                  <table className="min-w-full rounded-xl overflow-hidden">
                    <thead>
                      <tr className="bg-blue-50 dark:bg-blue-950">
                        <th className="p-3">Student</th>
                        <th className="p-3">File</th>
                        <th className="p-3">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {submissions.map((sub, idx) => (
                        <tr key={idx} className="border-t hover:bg-blue-100 dark:hover:bg-blue-900 transition">
                          <td className="p-3">{sub.student}</td>
                          <td className="p-3">{sub.name}</td>
                          <td className="p-3">{sub.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </Card>
      </motion.div>
    </Layout>
  );
}
