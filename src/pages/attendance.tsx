"use client";
import React from "react";
import BaseLayout from "@/components/BaseLayout";
import { Card, Button, Input, Switch } from "@/components/ui";
import { Download, QrCode, CalendarDays, UserCheck, FileText } from "lucide-react";

export default function AttendancePage() {
  const [facultyPresent, setFacultyPresent] = React.useState(true);
  const [selectedSubject, setSelectedSubject] = React.useState("Physics");
  const [studentAttendance, setStudentAttendance] = React.useState([
    { name: "Amit Kumar", present: true },
    { name: "Priya Singh", present: false },
    { name: "Rahul Verma", present: true },
  ]);
  const [correction, setCorrection] = React.useState("");
  const [month, setMonth] = React.useState("July 2025");
  const stats = [
    { label: "Total Classes", value: 22 },
    { label: "Present", value: 20 },
    { label: "Absent", value: 2 },
    { label: "Attendance %", value: "91%" },
  ];

  return (
    <BaseLayout title="Attendance">
      <div className="min-h-screen w-full bg-gradient-to-br from-blue-100 via-purple-100 to-green-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4 md:p-8">
        {/* Hero Banner */}
        <div className="mb-8">
          <Card className="bg-gradient-to-r from-green-400 via-green-600 to-green-800 text-white flex flex-col md:flex-row items-center justify-between p-8 shadow-2xl rounded-3xl border-0">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-2 tracking-tight drop-shadow">Attendance Dashboard Test</h1>
              <p className="text-xl md:text-2xl opacity-90 font-medium">Track, manage, and analyze attendance with style and clarity.</p>
            </div>
            <UserCheck className="text-7xl md:text-8xl opacity-90 drop-shadow-lg" />
          </Card>
        </div>
        {/* Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, i) => (
            <Card key={i} className="flex flex-col items-center justify-center bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 text-white border-0 shadow-xl rounded-3xl hover:scale-105 hover:shadow-2xl transition-transform backdrop-blur">
              <span className="text-lg font-semibold mb-1 tracking-tight">{stat.label}</span>
              <span className="text-2xl font-bold">{stat.value}</span>
            </Card>
          ))}
        </div>
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* My Daily Attendance */}
          <Card className="flex flex-col gap-6 p-8 bg-white/90 dark:bg-gray-900/90 border-0 shadow-xl rounded-3xl backdrop-blur">
            <h2 className="font-bold text-xl mb-4 flex items-center gap-2 text-[#2563eb] drop-shadow"><UserCheck /> My Daily Attendance</h2>
            <div className="flex items-center gap-4 mb-4">
              <span className="font-semibold text-red-500">Present</span>
              <Switch checked={facultyPresent} onCheckedChange={setFacultyPresent} className="data-[state=checked]:bg-primary data-[state=unchecked]:bg-gray-300 w-12 h-6 rounded-full" />
            </div>
          </Card>
          {/* Mark Student Attendance */}
          <Card className="flex flex-col gap-6 p-8 bg-white/90 dark:bg-gray-900/90 border-0 shadow-xl rounded-3xl">
            <h2 className="font-bold text-xl mb-4 flex items-center gap-2 text-[#7c3aed] drop-shadow"><CalendarDays /> Mark Student Attendance</h2>
            <select value={selectedSubject} onChange={e => setSelectedSubject(e.target.value)} className="border rounded px-3 py-2 mb-4 focus:ring-2 focus:ring-[#7c3aed]">
              <option>Physics</option>
              <option>Maths</option>
              <option>Chemistry</option>
            </select>
            <table className="min-w-full border rounded-xl overflow-hidden shadow">
              <thead>
                <tr className="bg-blue-50 dark:bg-blue-950">
                  <th className="p-3">Student</th>
                  <th className="p-3">Present</th>
                </tr>
              </thead>
              <tbody>
                {studentAttendance.map((student, idx) => (
                  <tr key={idx} className="border-t hover:bg-blue-100 dark:hover:bg-blue-900 transition">
                    <td className="p-3 font-semibold">{student.name}</td>
                    <td className="p-3">
                      <Switch checked={student.present} onCheckedChange={(checked: boolean) => {
                        const updated = [...studentAttendance];
                        updated[idx].present = checked;
                        setStudentAttendance(updated);
                      }} className="data-[state=checked]:bg-primary data-[state=unchecked]:bg-gray-300 w-8 h-5 rounded-full" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
          {/* Monthly Report Generation */}
          <Card className="flex flex-col gap-6 p-8 bg-white/90 dark:bg-gray-900/90 border-0 shadow-xl rounded-3xl">
            <h2 className="font-bold text-xl mb-4 flex items-center gap-2 text-[#2563eb] drop-shadow"><FileText /> Monthly Report</h2>
            <select value={month} onChange={e => setMonth(e.target.value)} className="border rounded px-3 py-2 mb-4 focus:ring-2 focus:ring-[#2563eb]">
              <option>July 2025</option>
              <option>June 2025</option>
              <option>May 2025</option>
            </select>
            <Button className="px-4 py-2 bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white rounded flex items-center gap-2 border-0 shadow hover:from-blue-600 hover:to-indigo-600 transition-colors">Download Report</Button>
          </Card>
          {/* Attendance Correction Request */}
          <Card className="flex flex-col gap-6 p-8 bg-white/90 dark:bg-gray-900/90 border-0 shadow-xl rounded-3xl">
            <h2 className="font-bold text-xl mb-4 flex items-center gap-2 text-[#7c3aed] drop-shadow"><UserCheck /> Correction Request</h2>
            <form className="flex flex-col gap-4">
              <Input type="text" placeholder="Date" className="border rounded px-3 py-2" />
              <Input type="text" placeholder="Reason" className="border rounded px-3 py-2" value={correction} onChange={e => setCorrection(e.target.value)} />
              <Button className="px-4 py-2 bg-gradient-to-r from-[#7c3aed] to-[#2563eb] text-white rounded border-0 shadow hover:from-indigo-600 hover:to-blue-600 transition-colors">Submit Request</Button>
            </form>
          </Card>
        </div>
      </div>
    </BaseLayout>
  );
}
