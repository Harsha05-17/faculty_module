"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import SidebarNavigation from "../components/SidebarNavigation";
import Topbar from "../components/Topbar";
import { Card } from "../components/Card";
import { BadgeCheck, FileText, BarChart, AlertCircle, Star } from "lucide-react";

export default function PerformancePage() {
  const [score, setScore] = useState(0);
  const [justification, setJustification] = useState("");
  const [hodReview, setHodReview] = useState("");
  const [promotionEligible, setPromotionEligible] = useState(true);
  const [salarySlip, setSalarySlip] = useState(false);
  const [logs, setLogs] = useState([
    { type: "Appreciation", reason: "Excellent Research Output" },
    { type: "Warning", reason: "Late Attendance" },
  ]);
  const kpis = [
    { label: "Research Papers", value: 8 },
    { label: "Mentoring Sessions", value: 12 },
    { label: "Attendance %", value: "96%" },
    { label: "Feedback Score", value: "4.6" },
  ];

  return (
    <div className="bg-[#f7f9fb] min-h-screen flex flex-col">
      <Topbar title="Performance" />
      <div className="flex flex-1">
        <SidebarNavigation collapsed={false} />
        <main className="flex-1 p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Self-Appraisal Form */}
          <Card className="flex flex-col gap-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <h2 className="font-bold text-lg mb-2 flex items-center gap-2"><Star /> Self-Appraisal</h2>
              <form className="flex flex-col gap-2">
                <input type="number" min={0} max={10} value={score} onChange={e => setScore(Number(e.target.value))} className="border rounded px-3 py-1" placeholder="Score (0-10)" />
                <textarea value={justification} onChange={e => setJustification(e.target.value)} rows={2} className="border rounded px-3 py-1" placeholder="Justification" />
                <button className="px-4 py-1 bg-primary text-white rounded">Submit</button>
              </form>
            </motion.div>
          </Card>
          {/* HOD Review Form */}
          <Card className="flex flex-col gap-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <h2 className="font-bold text-lg mb-2 flex items-center gap-2"><BadgeCheck /> HOD Review</h2>
              <form className="flex flex-col gap-2">
                <textarea value={hodReview} onChange={e => setHodReview(e.target.value)} rows={2} className="border rounded px-3 py-1" placeholder="HOD Comments" />
                <button className="px-4 py-1 bg-primary text-white rounded">Submit Review</button>
              </form>
            </motion.div>
          </Card>
          {/* Promotion Eligibility Viewer */}
          <Card className="flex flex-col gap-4 items-center justify-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <h2 className="font-bold text-lg mb-2 flex items-center gap-2"><BarChart /> Promotion Eligibility</h2>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${promotionEligible ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                {promotionEligible ? "Eligible for Promotion" : "Not Eligible"}
              </span>
            </motion.div>
          </Card>
          {/* Salary Slip Viewer (mock PDF) */}
          <Card className="flex flex-col gap-4 items-center justify-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <h2 className="font-bold text-lg mb-2 flex items-center gap-2"><FileText /> Salary Slip</h2>
              <button className="px-4 py-2 bg-primary text-white rounded" onClick={() => setSalarySlip(true)}>View PDF</button>
              {salarySlip && <div className="mt-2 text-xs text-gray-500">[Mock PDF: Salary_Slip_July2025.pdf]</div>}
            </motion.div>
          </Card>
          {/* Warning/Appreciation Logs */}
          <Card className="flex flex-col gap-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <h2 className="font-bold text-lg mb-2 flex items-center gap-2"><AlertCircle /> Logs</h2>
              <ul className="list-none ml-2">
                {logs.map((log, idx) => (
                  <li key={idx} className="mb-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold mr-2 ${log.type === "Appreciation" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>{log.type}</span>
                    <span>{log.reason}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </Card>
          {/* KPI Tracker */}
          <Card className="flex flex-col gap-4 items-center justify-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <h2 className="font-bold text-lg mb-2 flex items-center gap-2"><BarChart /> KPI Tracker</h2>
              <div className="flex gap-6 mt-2">
                {kpis.map((kpi) => (
                  <div key={kpi.label} className="flex flex-col items-center">
                    <span className="font-bold text-primary text-lg">{kpi.value}</span>
                    <span className="text-xs text-gray-500">{kpi.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </Card>
        </main>
      </div>
    </div>
  );
}
