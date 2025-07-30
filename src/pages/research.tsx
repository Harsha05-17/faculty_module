"use client";
import { useState, useEffect } from "react";
import {
  Upload,
  FileText,
  BarChart,
  Award,
  Lightbulb,
  BookOpen,
  Search,
  Bell,
  User,
  Sun,
  Moon,
  Menu,
  LogOut,
  Edit,
  Eye,
  Trash2
} from "lucide-react";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { Select, SelectItem } from "../components/Select";
import { Card } from "../components/Card";
import SidebarNavigation from "../components/SidebarNavigation";
import { motion } from "framer-motion";
// Stub missing components (improved for Dashboard consistency)
const Switch = ({ checked, onCheckedChange, className }: { checked: boolean; onCheckedChange: (v: boolean) => void; className?: string }) => (
  <button
    className={`w-10 h-6 rounded-full border flex items-center px-1 transition-colors duration-200 ${checked ? 'bg-primary' : 'bg-gray-300'} ${className || ''}`}
    aria-label="Toggle dark mode"
    onClick={() => onCheckedChange(!checked)}
  >
    <span className={`w-4 h-4 rounded-full bg-white shadow transition-transform duration-200 ${checked ? 'translate-x-4' : ''}`}></span>
  </button>
);
const Tabs = ({ children }: { children: React.ReactNode }) => <div className="w-full">{children}</div>;
const TabsList = ({ children, className }: { children: React.ReactNode; className?: string }) => <div className={`flex gap-4 mb-6 ${className || ''}`}>{children}</div>;
const TabsTrigger = ({ children, value }: { children: React.ReactNode; value: string }) => <button className="px-4 py-2 rounded bg-gray-100 hover:bg-primary hover:text-white transition-colors font-medium flex items-center gap-2">{children}</button>;
const TabsContent = ({ children, value }: { children: React.ReactNode; value: string }) => <div className="mt-2">{children}</div>;
const DropdownMenu = ({ children }: { children: React.ReactNode }) => <div className="relative">{children}</div>;
const DropdownMenuTrigger = ({ children }: { children: React.ReactNode }) => <>{children}</>;
const DropdownMenuContent = ({ children }: { children: React.ReactNode; align?: string }) => <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-neutral-900 shadow-lg rounded-xl p-2 z-50">{children}</div>;
const DropdownMenuItem = ({ children, className }: { children: React.ReactNode; className?: string }) => <div className={`py-2 px-4 hover:bg-blue-50 dark:hover:bg-blue-900 cursor-pointer rounded ${className || ''}`}>{children}</div>;
const Table = ({ children, className }: { children: React.ReactNode; className?: string }) => <table className={`w-full text-sm ${className || ''}`}>{children}</table>;
const TableHeader = ({ children }: { children: React.ReactNode }) => <thead className="bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-gray-200">{children}</thead>;
const TableRow = ({ children, className }: { children: React.ReactNode; className?: string }) => <tr className={`transition-colors ${className || ''}`}>{children}</tr>;
const TableCell = ({ children, className }: { children: React.ReactNode; className?: string }) => <td className={`py-2 px-3 ${className || ''}`}>{children}</td>;
const TableBody = ({ children }: { children: React.ReactNode }) => <tbody>{children}</tbody>;
const EmptyState = ({ message }: { message: string }) => <div className="text-center text-gray-400 py-8 text-lg font-medium">{message}</div>;
const Chart = () => <div className="w-full h-32 bg-gradient-to-r from-blue-200 to-blue-400 dark:from-blue-900 dark:to-blue-700 rounded-xl flex items-center justify-center text-blue-700 dark:text-blue-300">[Chart Placeholder]</div>;

export default function ResearchPage() {
  // State
  const [paper, setPaper] = useState<File | null>(null);
  const [fdp, setFdp] = useState<File | null>(null);
  const [citations, setCitations] = useState(24);
  const [grant, setGrant] = useState(50000);
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") === "dark";
    }
    return false;
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifications] = useState([
    { id: 1, message: "New citation added!" },
    { id: 2, message: "FDP certificate approved." }
  ]);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      document.documentElement.classList.toggle("dark", darkMode);
      localStorage.setItem("theme", darkMode ? "dark" : "light");
    }
  }, [darkMode]);

  // ...existing code...
  // Only use window for sidebar collapse if available
  const isSidebarCollapsed = typeof window !== 'undefined' ? (!sidebarOpen && window.innerWidth < 1024) : !sidebarOpen;
  return (
    <div className={darkMode ? "bg-neutral-900 min-h-screen flex flex-col" : "bg-[#f7f9fb] min-h-screen flex flex-col"}>
      {/* Sticky Topbar */}
      <header className="sticky top-0 z-30 bg-white dark:bg-neutral-950 shadow flex items-center justify-between px-6 py-3">
        <div className="flex items-center gap-3">
          <Button variant="ghost" className="lg:hidden" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu />
          </Button>
          <span className="text-2xl font-bold flex items-center gap-2"><BookOpen className="text-blue-600 dark:text-blue-400" /> Research</span>
        </div>
        <div className="flex items-center gap-4">
          <Input
            placeholder="Search papers, journals, DOI..."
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
      </header>

      {/* Responsive Sidebar */}
      <SidebarNavigation collapsed={isSidebarCollapsed} />

      {/* Main Content */}
      <main className="flex flex-col gap-8 p-6 lg:pl-72">
        <Card className="p-6 mb-6">
          <Tabs>
            <TabsList>
              <TabsTrigger value="papers">Papers</TabsTrigger>
              <TabsTrigger value="fdp">FDP</TabsTrigger>
              <TabsTrigger value="grants">Grants</TabsTrigger>
              <TabsTrigger value="ai">AI Insights</TabsTrigger>
            </TabsList>
            <TabsContent value="papers">
              {/* Example Table for Papers */}
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableCell>Title</TableCell>
                    <TableCell>Journal</TableCell>
                    <TableCell>Year</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {/* Example row */}
                  <TableRow>
                    <TableCell>Quantum Computing Advances</TableCell>
                    <TableCell>Nature</TableCell>
                    <TableCell>2024</TableCell>
                    <TableCell className="flex gap-2">
                      <Button variant="ghost"><Eye /></Button>
                      <Button variant="ghost"><Edit /></Button>
                      <Button variant="ghost" className="text-red-500"><Trash2 /></Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TabsContent>
            <TabsContent value="fdp">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold flex items-center gap-2"><Award /> FDP Upload</h2>
                <Button variant="outline">View All</Button>
              </div>
              <form className="flex flex-col gap-3 mb-6">
                <Input type="file" onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFdp(e.target.files?.[0] || null)} />
                <Input type="text" placeholder="Certificate Name" />
                <Input type="date" />
                <Input type="text" placeholder="Topic" />
                <Button type="submit" variant="default">Submit</Button>
              </form>
              <div className="mt-2 text-xs text-gray-500 flex items-center gap-2"><Lightbulb className="text-yellow-500" />AI FDP Suggestions: <span className="font-bold">Quantum Computing, Data Science</span></div>
            </TabsContent>
            <TabsContent value="grants">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold flex items-center gap-2"><BookOpen /> Research Grant Tracking</h2>
                <Button variant="outline">View All</Button>
              </div>
              <div className="mb-2">Current Grant: <span className="font-bold text-green-500">${grant}</span></div>
              <Button variant="default" onClick={() => setGrant(grant + 1000)}>
                Add Grant
              </Button>
              <div className="mt-6">
                <Chart />
              </div>
            </TabsContent>
            <TabsContent value="ai">
              <div className="flex flex-col items-center justify-center gap-4">
                <h2 className="text-xl font-bold mb-2 flex items-center gap-2"><Search /> AI Insights</h2>
                <div className="text-gray-700 mb-2">GPT-based FDP Recommendations: <span className="font-bold text-blue-500">AI, ML, Quantum</span></div>
                <div className="text-gray-700">Citation auto-fetch: <span className="font-bold text-yellow-500">Planned</span></div>
              </div>
            </TabsContent>
          </Tabs>
        </Card>
        <Card className="p-6 flex flex-col gap-6">
          <h2 className="text-lg font-bold mb-2 flex items-center gap-2"><FileText /> Recent Activity</h2>
          <ul className="text-sm text-gray-600 dark:text-gray-300 mb-4">
            <li>Uploaded paper: Quantum Computing Advances</li>
            <li>FDP certificate: Data Science</li>
            <li>Grant increased: $1000</li>
          </ul>
          <h2 className="text-lg font-bold mb-2 flex items-center gap-2"><BarChart /> Citation Stats</h2>
          <div className="font-bold text-purple-500 text-2xl mb-2">{citations}</div>
          <Button variant="default" onClick={() => setCitations(citations + 1)}>
            Add Citation
          </Button>
        </Card>
      </main>
    </div>
  );
}
