"use client";

import { Search, Bell, User, Moon, Sun } from "lucide-react";
import { useState } from "react";

interface TopbarProps {
  title?: string;
  className?: string;
  theme?: string | null;
  setTheme?: (theme: string) => void;
}

export default function Topbar({
  title = "Dashboard",
  className = "",
  theme,
  setTheme,
}: TopbarProps) {
  const [localTheme, setLocalTheme] = useState("light");
  const [profileOpen, setProfileOpen] = useState(false);
  const activeTheme = theme ?? localTheme;

  const changeTheme = (nextTheme: string) => {
    if (setTheme) {
      setTheme(nextTheme);
    } else {
      setLocalTheme(nextTheme);
    }
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
  };

  return (
    <header className={`sticky top-0 bg-white dark:bg-darkbg flex items-center justify-between gap-4 px-4 md:px-6 py-2 md:py-3 shadow rounded-b-xl z-30 ${className}`}>
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <h1 className="text-lg font-semibold text-darkbg dark:text-white whitespace-nowrap">{title}</h1>
        <div className="flex items-center gap-2 bg-background dark:bg-darkbg rounded-lg px-2 py-1 w-full max-w-lg">
          <Search className="text-primary shrink-0" aria-hidden="true" />
          <input
            type="search"
            aria-label="Search"
            placeholder="Search..."
            className="bg-transparent outline-none text-sm text-darkbg dark:text-white w-full"
          />
        </div>
      </div>
      <div className="flex items-center gap-4 md:gap-6">
        <button type="button" aria-label="Notifications" className="relative">
          <Bell className="text-primary cursor-pointer" aria-hidden="true" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full" aria-hidden="true"></span>
        </button>
        <div className="relative">
          <button
            type="button"
            aria-label="Open profile menu"
            aria-expanded={profileOpen}
            onClick={() => setProfileOpen((open) => !open)}
            className="flex items-center gap-2 rounded-full bg-background dark:bg-darkbg px-2 py-1"
          >
            <User className="text-primary" aria-hidden="true" />
            <span className="hidden md:inline text-darkbg dark:text-white text-sm">Admin</span>
          </button>
          {profileOpen && (
            <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-darkbg rounded shadow-lg py-2 z-20">
              <a href="#" className="block px-4 py-2 text-darkbg dark:text-white hover:bg-background dark:hover:bg-primary rounded">Profile</a>
              <a href="#" className="block px-4 py-2 text-darkbg dark:text-white hover:bg-background dark:hover:bg-primary rounded">Logout</a>
            </div>
          )}
        </div>
        <button
          type="button"
          aria-label={activeTheme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          onClick={() => changeTheme(activeTheme === "dark" ? "light" : "dark")}
          className="ml-2 rounded-full bg-background dark:bg-darkbg p-2"
        >
          {activeTheme === "dark" ? <Sun className="text-yellow-400" /> : <Moon className="text-gray-600" />}
        </button>
      </div>
    </header>
  );
}
