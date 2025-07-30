"use client";

import React, { ReactNode, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SidebarNavigation from "./SidebarNavigation";
import Topbar from "./Topbar";

interface LayoutProps {
  title?: string;
  children: ReactNode;
}

export default function Layout({ title, children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  // Optional: sync dark mode with system preference or localStorage
  useEffect(() => {
    const darkPref = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDarkMode(darkPref);
  }, []);

  // Toggle dark mode handler
  const toggleDarkMode = () => {
    setDarkMode((d) => !d);
  };

  return (
    <div className={`${darkMode ? "dark" : ""} min-h-screen flex flex-col bg-[#f7f9fb] dark:bg-[#111827]`}>
      {/* Sticky Topbar */}
      <Topbar
        title={title || "Dashboard"}
        className="sticky top-0 z-30 bg-white dark:bg-[#1f2937] shadow"
      />
      <div className="flex flex-1">
        {/* Collapsible Sidebar */}
        <motion.aside
          initial={false}
          animate={{ width: sidebarOpen ? 256 : 64 }}
          transition={{ type: "spring", stiffness: 200, damping: 30 }}
          className="bg-[#1f2937] dark:bg-[#1f2937] shadow h-full flex flex-col"
        >
          {/* Sidebar toggle button */}
          <button
            className="p-2 m-2 rounded bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 md:hidden"
            onClick={() => setSidebarOpen((open) => !open)}
            aria-label="Toggle Sidebar"
          >
            {/* Hamburger icon */}
            <span className="block w-6 h-0.5 bg-gray-700 dark:bg-gray-200 mb-1" />
            <span className="block w-6 h-0.5 bg-gray-700 dark:bg-gray-200 mb-1" />
            <span className="block w-6 h-0.5 bg-gray-700 dark:bg-gray-200" />
          </button>
          <div className="flex-1 overflow-y-auto">
            <SidebarNavigation collapsed={!sidebarOpen} />
          </div>
        </motion.aside>
        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 grid grid-cols-1 bg-[#f7f9fb] dark:bg-[#111827]">
          {children}
        </main>
      </div>
    </div>
  );
}
