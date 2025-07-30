import React from "react";
import { User, Users, Sun, Moon, Table, Bell, ShieldCheck, Lock, Briefcase, BookOpen, CalendarCheck2, FlaskConical, MessageCircle, BarChart3, GraduationCap, Settings } from "lucide-react";
import { Button } from "./Button";

const routes = [
  { label: "Dashboard", icon: <Table />, href: "/dashboard" },
  { label: "Recruitment", icon: <Briefcase />, href: "/recruitment" },
  { label: "Academics", icon: <BookOpen />, href: "/academics" },
  { label: "Attendance", icon: <CalendarCheck2 />, href: "/attendance" },
  { label: "Research", icon: <FlaskConical />, href: "/research" },
  { label: "Feedback", icon: <MessageCircle />, href: "/feedback" },
  { label: "Mentorship", icon: <User />, href: "/mentorship" },
  { label: "Performance", icon: <BarChart3 />, href: "/performance" },
  { label: "Exit/Alumni", icon: <GraduationCap />, href: "/exit" },
  { label: "Settings", icon: <Settings />, href: "/settings" },
];

const Sidebar = ({ theme, setTheme }: { theme: string | null; setTheme: (t: string) => void }) => {
  return (
    <aside className="sticky top-0 h-screen w-20 bg-background border-r shadow-md flex flex-col items-center py-6 gap-4">
      <div className="flex flex-col gap-4 flex-1 w-full">
        {routes.map((route, i) => (
          <a
            key={i}
            href={route.href}
            title={route.label}
            className="w-full flex flex-col items-center justify-center py-2 rounded-md transition-colors text-muted-foreground hover:text-primary hover:bg-primary/10 focus:outline-none"
          >
            <span className="text-2xl mb-1">{route.icon}</span>
            <span className="text-xs font-semibold">{route.label}</span>
          </a>
        ))}
      </div>
      <div className="flex flex-col gap-2 w-full items-center">
        <Button variant="ghost" className="w-full" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme === "dark" ? <Sun /> : <Moon />}</Button>
      </div>
    </aside>
  );
};
export default Sidebar;
