"use client";
import { useState } from "react";
import Layout from "../components/Layout";
import { Card } from "../components/Card";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { Select, SelectItem } from "../components/Select";
import SidebarNavigation from "../components/SidebarNavigation";
import { motion } from "framer-motion";
import {
  Upload,
  FileText,
  Calendar,
  UserCheck,
  UserPlus,
  BadgeCheck,
  FileCheck,
  Bell,
  LogOut,
  Edit,
  Eye,
  Trash2
} from "lucide-react";

// Stub missing components
const DropdownMenu = ({ children }: { children: React.ReactNode }) => <div className="relative">{children}</div>;
const DropdownMenuTrigger = ({ children }: { children: React.ReactNode }) => <>{children}</>;
const DropdownMenuContent = ({ children }: { children: React.ReactNode; align?: string }) => <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-neutral-900 shadow-lg rounded-xl p-2 z-50">{children}</div>;
const DropdownMenuItem = ({ children, className }: { children: React.ReactNode; className?: string }) => <div className={`py-2 px-4 hover:bg-blue-50 dark:hover:bg-blue-900 cursor-pointer rounded ${className || ''}`}>{children}</div>;
const Switch = ({ checked, onCheckedChange, className }: { checked: boolean; onCheckedChange: (v: boolean) => void; className?: string }) => (
  <button
    className={`w-10 h-6 rounded-full border flex items-center px-1 transition ${checked ? 'bg-blue-600' : 'bg-gray-300'} ${className || ''}`}
    aria-label="Toggle dark mode"
    onClick={() => onCheckedChange(!checked)}
  >
    <span className={`w-4 h-4 rounded-full bg-white shadow transition ${checked ? 'translate-x-4' : ''}`}></span>
  </button>
);

export default function RecruitmentPage() {
  const [interviewer, setInterviewer] = useState("");
  const [offerName, setOfferName] = useState("");
  const [offerPosition, setOfferPosition] = useState("");
  const [offerSalary, setOfferSalary] = useState("");
  const [search, setSearch] = useState("");
  const [resume, setResume] = useState<File | null>(null);
  const [jd, setJd] = useState<File | null>(null);
  const [joiningDate, setJoiningDate] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifications] = useState([
    { id: 1, message: "New candidate applied!" },
    { id: 2, message: "Interview scheduled." }
  ]);
  const candidates = [
    { id: 1, name: "Dr. Harshini", position: "Physics", status: "Interviewed", score: 87 },
    { id: 2, name: "Amit Kumar", position: "Maths", status: "Applied", score: 72 }
  ];
  const filteredCandidates = candidates.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.position.toLowerCase().includes(search.toLowerCase()) ||
    c.status.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Layout title="Recruitment">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-4 mb-8">
          <Input
            placeholder="Search candidates, position, status..."
            value={search}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
            className="w-64"
          />
          <DropdownMenu>
            <DropdownMenuTrigger>
              <Button variant="ghost">
                <Bell />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {notifications.length === 0 ? (
                <DropdownMenuItem>No notifications</DropdownMenuItem>
              ) : (
                notifications.map(n => (
                  <DropdownMenuItem key={n.id}>{n.message}</DropdownMenuItem>
                ))
              )}
            </DropdownMenuContent>
          </DropdownMenu>
          <Switch checked={darkMode} onCheckedChange={setDarkMode} className="mx-2" />
          <DropdownMenu>
            <DropdownMenuTrigger>
              <Button variant="ghost" style={{ padding: 0 }}>
                <img src="https://i.pravatar.cc/40?u=faculty" alt="Profile" className="w-8 h-8 rounded-full border-2 border-primary" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem className="text-red-500 flex items-center gap-2"><LogOut /> Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6 flex flex-col gap-6">
            <h2 className="text-xl font-bold flex items-center gap-2 mb-4"><Upload /> Upload CV</h2>
            <Input type="file" onChange={(e: React.ChangeEvent<HTMLInputElement>) => setResume(e.target.files?.[0] || null)} />
            {resume && <div className="text-sm text-gray-600 dark:text-gray-300 mt-2">Selected: {resume.name}</div>}
            <h2 className="text-xl font-bold flex items-center gap-2 mt-8 mb-4"><FileText /> Upload Job Description</h2>
            <Input type="file" onChange={(e: React.ChangeEvent<HTMLInputElement>) => setJd(e.target.files?.[0] || null)} />
            {jd && <div className="text-sm text-gray-600 dark:text-gray-300 mt-2">Selected: {jd.name}</div>}
            <h2 className="text-xl font-bold flex items-center gap-2 mt-8 mb-4"><Calendar /> Interview Details</h2>
            <form className="flex flex-col gap-3 mb-6">
              <Input type="date" value={joiningDate} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setJoiningDate(e.target.value)} />
              <Input type="text" placeholder="Interviewer" value={interviewer} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInterviewer(e.target.value)} />
              <Button type="submit" variant="default">Schedule Interview</Button>
            </form>
            <h2 className="text-xl font-bold flex items-center gap-2 mt-8 mb-4"><BadgeCheck /> Offer Details</h2>
            <form className="flex flex-col gap-3 mb-6">
              <Input type="text" placeholder="Name" value={offerName} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setOfferName(e.target.value)} />
              <Input type="text" placeholder="Position" value={offerPosition} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setOfferPosition(e.target.value)} />
              <Input type="text" placeholder="Salary" value={offerSalary} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setOfferSalary(e.target.value)} />
              <Button type="submit" variant="default">Send Offer</Button>
            </form>
          </Card>
          <Card className="p-6 flex flex-col gap-6">
            <h2 className="text-lg font-bold mb-2 flex items-center gap-2"><UserCheck /> Candidates</h2>
            {filteredCandidates.length === 0 ? (
              <div className="text-center text-gray-400 py-8">No candidates found.</div>
            ) : (
              <table className="w-full rounded-xl overflow-hidden text-sm">
                <thead className="bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-gray-200">
                  <tr>
                    <td className="py-2 px-3">Name</td>
                    <td className="py-2 px-3">Position</td>
                    <td className="py-2 px-3">Status</td>
                    <td className="py-2 px-3">Score</td>
                    <td className="py-2 px-3">Actions</td>
                  </tr>
                </thead>
                <tbody>
                  {filteredCandidates.map(c => (
                    <tr key={c.id} className="hover:bg-blue-50 dark:hover:bg-blue-950 transition">
                      <td className="py-2 px-3">{c.name}</td>
                      <td className="py-2 px-3">{c.position}</td>
                      <td className="py-2 px-3">{c.status}</td>
                      <td className="py-2 px-3">{c.score}</td>
                      <td className="py-2 px-3 flex gap-2">
                        <Button variant="ghost"><Eye /></Button>
                        <Button variant="ghost"><Edit /></Button>
                        <Button variant="ghost" className="text-red-500"><Trash2 /></Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </Card>
        </div>
      </motion.div>
    </Layout>
  );
}
