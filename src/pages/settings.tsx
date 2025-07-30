"use client";
import { useState } from "react";
import BaseLayout from "@/components/BaseLayout";
import { Card, Button, Input, Switch, DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui";
import { motion } from "framer-motion";
import { User, Users, Sun, Moon, Table, Bell, ShieldCheck, Lock } from "lucide-react";

export default function SettingsPage() {
  const [profile, setProfile] = useState({ name: "Dr. Harshini", email: "harshini@univ.edu", password: "", avatar: "https://i.pravatar.cc/100?u=faculty" });
  const [role, setRole] = useState("Faculty");
  const [permissions, setPermissions] = useState({ edit: true, view: true, delete: false });
  const [notifications, setNotifications] = useState({ email: true, sms: false });
  const [theme, setTheme] = useState("dark");
  const [twoFA, setTwoFA] = useState(false);
  const [auditLog] = useState([
    { action: "Login", time: "2025-07-27 09:00" },
    { action: "Profile Update", time: "2025-07-27 09:10" },
    { action: "Role Changed", time: "2025-07-27 09:15" },
    { action: "2FA Enabled", time: "2025-07-27 09:20" },
  ]);
  const [alerts] = useState([
    { id: 1, message: "Password changed successfully." },
    { id: 2, message: "2FA enabled." },
    { id: 3, message: "New login from device." }
  ]);


  // Dashboard-style summary cards
  const summary = [
    { label: "Profile", value: profile.name, icon: <User className="text-blue-500" /> },
    { label: "Role", value: role, icon: <Users className="text-green-500" /> },
    { label: "Theme", value: theme.charAt(0).toUpperCase() + theme.slice(1), icon: theme === "dark" ? <Moon className="text-purple-500" /> : <Sun className="text-yellow-500" /> },
    { label: "2FA", value: twoFA ? "Enabled" : "Disabled", icon: <ShieldCheck className={twoFA ? "text-green-500" : "text-gray-400"} /> },
    { label: "Audit Logs", value: auditLog.length, icon: <Table className="text-red-500" /> },
  ];

  // Dashboard-style quick actions
  const quickActions = [
    { label: "Update Profile", icon: <User />, href: "#profile" },
    { label: "Change Role", icon: <Users />, href: "#role" },
    { label: twoFA ? "Disable 2FA" : "Enable 2FA", icon: <ShieldCheck />, href: "#2fa", onClick: () => setTwoFA(!twoFA) },
    { label: "Toggle Theme", icon: <Sun />, href: "#theme", onClick: () => setTheme(theme === "dark" ? "light" : "dark") },
    { label: "View Logs", icon: <Table />, href: "#logs" },
  ];


  return (
    <BaseLayout title="Settings">
      <div className="min-h-screen w-full bg-gradient-to-br from-blue-100 via-purple-100 to-green-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4 md:p-8">
        {/* Summary Cards */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          {summary.map((m, i) => (
            <Card key={i} className="flex flex-col items-center justify-center bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 text-white border-0 shadow-xl rounded-3xl hover:scale-105 hover:shadow-2xl transition-transform backdrop-blur">
              <span className="text-3xl mb-2 drop-shadow-lg">{m.icon}</span>
              <span className="text-lg font-semibold mb-1 tracking-tight">{m.label}</span>
              <span className="text-2xl font-bold">{m.value}</span>
            </Card>
          ))}
        </motion.div>
        {/* Quick Actions */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="grid grid-cols-2 gap-6 mb-8">
          {quickActions.map((action, i) => (
            <Button
              key={i}
              className="bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white rounded-2xl shadow-xl flex flex-col items-center justify-center p-6 hover:from-blue-600 hover:to-indigo-600 transition-colors font-semibold text-lg border-0"
              onClick={action.onClick}
            >
              <span className="text-2xl mb-2 drop-shadow-lg">{action.icon}</span>
              {action.label}
            </Button>
          ))}
        </motion.div>
        {/* Main Content */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Update Profile */}
          <Card className="flex flex-col gap-6 items-center justify-center p-8 bg-white/90 dark:bg-gray-900/90 border-0 shadow-xl rounded-3xl backdrop-blur">
            <h2 className="font-bold text-xl mb-4 flex items-center gap-2 text-[#2563eb] drop-shadow"><User /> Update Profile</h2>
            <img src={profile.avatar} alt="Avatar" className="w-20 h-20 rounded-full mb-2 border-4 border-primary" />
            <form className="flex flex-col gap-4 w-full max-w-xs">
              <Input type="text" placeholder="Name" value={profile.name} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setProfile({ ...profile, name: e.target.value })} />
              <Input type="email" placeholder="Email" value={profile.email} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setProfile({ ...profile, email: e.target.value })} />
              <Input type="password" placeholder="Password" value={profile.password} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setProfile({ ...profile, password: e.target.value })} />
              <Button className="px-4 py-2 bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white rounded border-0 shadow hover:from-blue-600 hover:to-indigo-600 transition-colors">Update</Button>
            </form>
          </Card>
          {/* Role Manager */}
          <Card className="flex flex-col gap-6 p-8 bg-white/90 dark:bg-gray-900/90 border-0 shadow-xl rounded-3xl">
            <h2 className="font-bold text-xl mb-4 flex items-center gap-2 text-[#7c3aed] drop-shadow"><Users /> Role Manager</h2>
            <select value={role} onChange={e => setRole(e.target.value)} className="border rounded px-3 py-2 mb-4 focus:ring-2 focus:ring-[#7c3aed]">
              <option>Faculty</option>
              <option>HOD</option>
              <option>Admin</option>
            </select>
            <div className="flex gap-4">
              {Object.keys(permissions).map((perm) => (
                <label key={perm} className="flex items-center gap-2">
                  <span>{perm.charAt(0).toUpperCase() + perm.slice(1)}</span>
                  <Switch checked={permissions[perm as keyof typeof permissions]} onCheckedChange={(checked: boolean) => setPermissions({ ...permissions, [perm]: checked })} className="data-[state=checked]:bg-primary data-[state=unchecked]:bg-gray-300 w-8 h-5 rounded-full" />
                </label>
              ))}
            </div>
          </Card>
          {/* Notifications */}
          <Card className="flex flex-col gap-6 p-8 bg-white/90 dark:bg-gray-900/90 border-0 shadow-xl rounded-3xl">
            <h2 className="font-bold text-xl mb-4 flex items-center gap-2 text-[#2563eb] drop-shadow"><Bell /> Notifications</h2>
            <DropdownMenu>
              <DropdownMenuTrigger>
                <Button variant="ghost">
                  <Bell />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {alerts.length === 0 ? (
                  <DropdownMenuItem>No notifications</DropdownMenuItem>
                ) : (
                  alerts.map(n => (
                    <DropdownMenuItem key={n.id}>{n.message}</DropdownMenuItem>
                  ))
                )}
              </DropdownMenuContent>
            </DropdownMenu>
            <label className="flex items-center gap-2">
              <span>Email</span>
              <Switch checked={notifications.email} onCheckedChange={(checked: boolean) => setNotifications({ ...notifications, email: checked })} className="data-[state=checked]:bg-primary data-[state=unchecked]:bg-gray-300 w-8 h-5 rounded-full" />
            </label>
            <label className="flex items-center gap-2">
              <span>SMS</span>
              <Switch checked={notifications.sms} onCheckedChange={(checked: boolean) => setNotifications({ ...notifications, sms: checked })} className="data-[state=checked]:bg-primary data-[state=unchecked]:bg-gray-300 w-8 h-5 rounded-full" />
            </label>
          </Card>
          {/* 2FA & Security */}
          <Card className="flex flex-col gap-6 p-8 bg-white/90 dark:bg-gray-900/90 border-0 shadow-xl rounded-3xl items-center justify-center">
            <h2 className="font-bold text-xl mb-4 flex items-center gap-2 text-[#7c3aed] drop-shadow"><ShieldCheck /> 2FA & Security</h2>
            <label className="flex items-center gap-2">
              <span>Enable 2FA</span>
              <Switch checked={twoFA} onCheckedChange={setTwoFA} className="data-[state=checked]:bg-primary data-[state=unchecked]:bg-gray-300 w-8 h-5 rounded-full" />
            </label>
          </Card>
          {/* Theme Switcher */}
          <Card className="flex flex-col gap-6 p-8 bg-white/90 dark:bg-gray-900/90 border-0 shadow-xl rounded-3xl items-center justify-center">
            <h2 className="font-bold text-xl mb-4 flex items-center gap-2 text-[#2563eb] drop-shadow"><Sun /> Theme</h2>
            <div className="flex gap-4">
              <Button className={`px-4 py-2 rounded ${theme === "light" ? "bg-primary text-white" : "bg-gray-300 text-darkbg"}`} onClick={() => setTheme("light")}>Light <Sun className="inline ml-1" /></Button>
              <Button className={`px-4 py-2 rounded ${theme === "dark" ? "bg-primary text-white" : "bg-gray-300 text-darkbg"}`} onClick={() => setTheme("dark")}>Dark <Moon className="inline ml-1" /></Button>
            </div>
          </Card>
          {/* Login History */}
          <Card className="flex flex-col gap-6 p-8 bg-white/90 dark:bg-gray-900/90 border-0 shadow-xl rounded-3xl">
            <h2 className="font-bold text-xl mb-4 flex items-center gap-2 text-[#7c3aed] drop-shadow"><Table /> Login History</h2>
            <table className="min-w-full border rounded-xl overflow-hidden shadow">
              <thead>
                <tr className="bg-gray-100 dark:bg-gray-800">
                  <th className="p-3">Action</th>
                  <th className="p-3">Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {auditLog.map((log, idx) => (
                  <tr key={idx} className="border-t hover:bg-blue-100 dark:hover:bg-blue-900 transition">
                    <td className="p-3">{log.action}</td>
                    <td className="p-3">{log.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </motion.div>
      </div>
    </BaseLayout>
  );
}
