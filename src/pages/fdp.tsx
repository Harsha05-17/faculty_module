"use client";
import { useState } from "react";
import SidebarNavigation from "../components/SidebarNavigation";
import Topbar from "../components/Topbar";
import { Card } from "../components/Card";
import { Upload, FileText, BadgeCheck, BookOpen, Sparkles, Tag } from "lucide-react";

export default function ResearchPage() {
  const [paper, setPaper] = useState({ doi: "", title: "", journal: "", date: "" });
  const [fdp, setFdp] = useState({ date: "", topic: "" });
  const [fdpCert, setFdpCert] = useState<File | null>(null);
  const [citations, setCitations] = useState([
    { title: "Quantum Physics", count: 42 },
    { title: "Mentoring Models", count: 18 },
  ]);
  const [funding, setFunding] = useState([
    { project: "Nano Research", amount: "$10,000", status: "Approved" },
    { project: "AI in Education", amount: "$5,000", status: "Pending" },
  ]);
  // Mock AI suggestions
  const aiSuggestions = [
    "Attend FDP on Data Science (IIT Bombay)",
    "Apply for DST Research Grant (2025)",
    "Publish in Nature Physics Journal",
  ];

  return (
    <div className="bg-[#f7f9fb] min-h-screen flex flex-col">
      <Topbar title="Research & FDP" />
      <div className="flex flex-1">
        <SidebarNavigation collapsed={false} />
        <main className="flex-1 p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Research Paper */}
          <Card className="flex flex-col gap-4">
            <h2 className="font-bold text-lg mb-2 flex items-center gap-2"><Upload /> Upload Research Paper</h2>
            <form className="flex flex-col gap-2">
              <input type="text" placeholder="DOI" className="border rounded px-3 py-1" value={paper.doi} onChange={e => setPaper({ ...paper, doi: e.target.value })} />
              <input type="text" placeholder="Title" className="border rounded px-3 py-1" value={paper.title} onChange={e => setPaper({ ...paper, title: e.target.value })} />
              <input type="text" placeholder="Journal" className="border rounded px-3 py-1" value={paper.journal} onChange={e => setPaper({ ...paper, journal: e.target.value })} />
              <input type="date" className="border rounded px-3 py-1" value={paper.date} onChange={e => setPaper({ ...paper, date: e.target.value })} />
              <button className="px-4 py-1 bg-primary text-white rounded">Upload</button>
            </form>
          </Card>
          {/* FDP Certificate Upload + Tracker */}
          <Card className="flex flex-col gap-4">
            <h2 className="font-bold text-lg mb-2 flex items-center gap-2"><BadgeCheck /> FDP Certificate Upload</h2>
            <input type="file" className="mb-2" onChange={e => setFdpCert(e.target.files?.[0] || null)} />
            {fdpCert && <span className="text-xs text-green-600">Uploaded: {fdpCert.name}</span>}
            <form className="flex flex-col gap-2 mt-2">
              <input type="date" className="border rounded px-3 py-1" value={fdp.date} onChange={e => setFdp({ ...fdp, date: e.target.value })} />
              <input type="text" placeholder="FDP Topic" className="border rounded px-3 py-1" value={fdp.topic} onChange={e => setFdp({ ...fdp, topic: e.target.value })} />
              <button className="px-4 py-1 bg-primary text-white rounded">Add FDP</button>
            </form>
          </Card>
          {/* Citation Count Table */}
          <Card className="flex flex-col gap-4">
            <h2 className="font-bold text-lg mb-2 flex items-center gap-2"><BookOpen /> Citation Count</h2>
            <table className="min-w-full border rounded">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-2">Paper</th>
                  <th className="p-2">Citations</th>
                </tr>
              </thead>
              <tbody>
                {citations.map((c, idx) => (
                  <tr key={idx} className="border-t">
                    <td className="p-2">{c.title}</td>
                    <td className="p-2"><span className="bg-primary text-white px-2 py-1 rounded-full text-xs">{c.count}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
          {/* Research Funding Table */}
          <Card className="flex flex-col gap-4">
            <h2 className="font-bold text-lg mb-2 flex items-center gap-2"><FileText /> Research Funding</h2>
            <table className="min-w-full border rounded">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-2">Project</th>
                  <th className="p-2">Amount</th>
                  <th className="p-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {funding.map((f, idx) => (
                  <tr key={idx} className="border-t">
                    <td className="p-2">{f.project}</td>
                    <td className="p-2">{f.amount}</td>
                    <td className="p-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${f.status === "Approved" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>{f.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
          {/* GPT FDP Recommendation Section */}
          <Card className="flex flex-col gap-4">
            <h2 className="font-bold text-lg mb-2 flex items-center gap-2"><Sparkles /> GPT FDP Recommendations</h2>
            <ul className="list-disc ml-6 text-gray-700">
              {aiSuggestions.map((s, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <Tag className="text-primary" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </Card>
        </main>
      </div>
    </div>
  );
}
