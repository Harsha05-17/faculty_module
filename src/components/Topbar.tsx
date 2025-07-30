"use client";
import { Search, Bell, User, Moon, Sun } from 'lucide-react';
import { useState } from 'react';

interface TopbarProps {
  title?: string;
  className?: string;
}

export default function Topbar({ title = "Dashboard", className = "" }: TopbarProps) {
  const [dark, setDark] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  return (
    <header className={`sticky top-0 bg-white dark:bg-darkbg flex items-center justify-between px-4 md:px-6 py-2 md:py-3 shadow rounded-b-xl z-30 ${className}`}>
      <div className="flex-1 flex justify-center">
        <div className="flex items-center gap-2 bg-background dark:bg-darkbg rounded-lg px-2 py-1 w-full max-w-lg">
          <Search className="text-primary" />
          <input type="text" placeholder="Search..." className="bg-transparent outline-none text-sm text-darkbg dark:text-white w-full" />
        </div>
      </div>
      <div className="flex items-center gap-4 md:gap-6">
        <button className="relative">
          <Bell className="text-primary cursor-pointer" />
          {/* Notification badge (optional) */}
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <div className="relative">
          <button onClick={() => setProfileOpen((o) => !o)} className="flex items-center gap-2 rounded-full bg-background dark:bg-darkbg px-2 py-1">
            <User className="text-primary" />
            <span className="hidden md:inline text-darkbg dark:text-white text-sm">Admin</span>
          </button>
          {profileOpen && (
            <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-darkbg rounded shadow-lg py-2 z-20">
              <a href="#" className="block px-4 py-2 text-darkbg dark:text-white hover:bg-background dark:hover:bg-primary rounded">Profile</a>
              <a href="#" className="block px-4 py-2 text-darkbg dark:text-white hover:bg-background dark:hover:bg-primary rounded">Logout</a>
            </div>
          )}
        </div>
        <button onClick={() => setDark((d) => !d)} className="ml-2 rounded-full bg-background dark:bg-darkbg p-2">
          {dark ? <Sun className="text-yellow-400" /> : <Moon className="text-gray-600" />}
        </button>
      </div>
    </header>
  );
}
