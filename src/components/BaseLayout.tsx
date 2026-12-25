"use client";

import React, { useState } from "react";
import Topbar from "./Topbar";
import Sidebar from "./Sidebar";

export default function BaseLayout({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState("light");

  return (
    <div className={`min-h-screen flex bg-background dark:bg-darkbg ${theme === "dark" ? "dark" : ""}`}>
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-gray-900 border-r flex flex-col p-4 gap-2">
        <Sidebar theme={theme} setTheme={setTheme} />
      </aside>
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-10 bg-white/80 dark:bg-gray-900/80 backdrop-blur border-b">
          <Topbar />
        </header>
        {/* Page Content */}
        <main className="flex-1 p-6 md:p-8">{children}</main>
      </div>
    </div>
  );
}
