"use client";
import { useState } from "react";
import { Home, UserPlus, BookOpen, CalendarCheck, FlaskConical, MessageSquare, Users, BarChart, LogOut, Settings, ChevronLeft, ChevronRight } from "lucide-react";
import { usePathname } from "next/navigation";

const menu = [
	{ label: "Dashboard", href: "/", icon: <Home /> },
	{ label: "Recruitment", href: "/recruitment", icon: <UserPlus /> },
	{ label: "Academics", href: "/academics", icon: <BookOpen /> },
	{ label: "Attendance", href: "/attendance", icon: <CalendarCheck /> },
	{ label: "Research", href: "/fdp", icon: <FlaskConical /> },
	{ label: "Feedback", href: "/feedback", icon: <MessageSquare /> },
	{ label: "Mentorship", href: "/mentoring", icon: <Users /> },
	{ label: "Performance", href: "/performance", icon: <BarChart /> },
	{ label: "Exit/Alumni", href: "/exit", icon: <LogOut /> },
	{ label: "Settings", href: "/settings", icon: <Settings /> },
];

export default function SidebarNavigation({ collapsed }: { collapsed: boolean }) {
	const pathname = usePathname();
	const [isCollapsed, setIsCollapsed] = useState(collapsed);
	return (
		<aside
			className={`fixed top-0 left-0 bg-darkbg dark:bg-darkbg text-white h-screen p-4 transition-all duration-300 flex flex-col ${isCollapsed ? "w-16" : "w-64"} shadow-lg z-30`}
			aria-label="Sidebar Navigation"
		>
			<div className="flex items-center justify-between mb-8">
				<span className={`font-bold text-lg transition-all duration-300 ${isCollapsed ? "hidden" : "block"}`}>Faculty Module</span>
				<button
					onClick={() => setIsCollapsed((c) => !c)}
					className="p-2 rounded hover:bg-primary focus:outline-none focus:ring-2 focus:ring-primary"
					aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
				>
					{isCollapsed ? <ChevronRight /> : <ChevronLeft />}
				</button>
			</div>
			<nav>
				<ul className="space-y-2">
					{menu.map((item) => (
						<li key={item.label}>
							<a
								href={item.href}
								className={`flex items-center gap-3 px-2 py-2 rounded-lg transition-colors font-medium
                  hover:bg-primary hover:text-white
                  ${pathname === item.href ? "bg-primary text-white" : "text-gray-300"}
                  focus:outline-none focus:ring-2 focus:ring-primary`}
								tabIndex={0}
							>
								<span className="text-xl">{item.icon}</span>
								{!isCollapsed && <span>{item.label}</span>}
							</a>
						</li>
					))}
				</ul>
			</nav>
		</aside>
	);
}
