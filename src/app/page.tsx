"use client";

import Layout from "../components/Layout";
import { Card } from "../components/Card";
import { User, FileText, CalendarCheck, Smile, GraduationCap } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { motion } from "framer-motion";

const summary = [
	{ label: "Total Faculty", value: 42, icon: <User className="text-blue-500" /> },
	{ label: "Research Count", value: 12, icon: <FileText className="text-purple-500" /> },
	{ label: "Pending Leaves", value: 3, icon: <CalendarCheck className="text-yellow-500" /> },
	{ label: "Feedback Score", value: "4.7/5", icon: <Smile className="text-green-500" /> },
];

const quickActions = [
	{ label: "Add Faculty", icon: <User />, href: "#" },
	{ label: "Upload Paper", icon: <FileText />, href: "#" },
];

const aiInsights = [
	{ icon: <GraduationCap className="text-green-500" />, title: "GPT-generated FDP", desc: "Quantum Computing, Data Science" },
	{ icon: <CalendarCheck className="text-yellow-500" />, title: "Contract Expiring Soon", desc: "2 faculty contracts end in 30 days" },
	{ icon: <Smile className="text-blue-500" />, title: "Feedback Summary", desc: "Overall positive, 1 concern flagged" },
];

const activity = [
	{ icon: <User />, text: "Dr. Sharma added to Physics department", time: "2m ago" },
	{ icon: <CalendarCheck />, text: "Interview scheduled for Prof. Singh", time: "10m ago" },
	{ icon: <FileText />, text: "Research paper uploaded by Dr. Rao", time: "1h ago" },
	{ icon: <Smile />, text: "Feedback received from students", time: "2h ago" },
];

const researchData = [
	{ department: 'Physics', papers: 5 },
	{ department: 'Math', papers: 3 },
	{ department: 'Chemistry', papers: 4 },
	{ department: 'Biology', papers: 2 },
];

export default function DashboardPage() {
	return (
		<Layout title="Dashboard">
			{/* Welcome Banner */}
			<motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
				<Card className="mb-8 bg-gradient-to-r from-blue-500 to-indigo-500 text-white flex flex-col md:flex-row items-center justify-between p-8 shadow-xl animate-fade-in">
					<div>
			<h1 className="text-3xl md:text-4xl font-bold mb-2">Welcome, Dr. Harshini 👋</h1>
			{/* Removed overlapping dashboard subtitle */}
					</div>
					<Smile className="text-6xl md:text-7xl opacity-80" />
				</Card>
			</motion.div>
	  {/* Centered Search Bar removed */}
	  {/* Summary Cards */}
			<motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
				{summary.map((m, i) => (
					<Card key={i} className="flex flex-col items-center justify-center hover:scale-105 hover:shadow-2xl transition-transform">
						<span className="text-3xl mb-2">{m.icon}</span>
						<span className="text-lg font-semibold text-gray-700 mb-1">{m.label}</span>
						<span className="text-2xl font-bold text-[#2563eb]">{m.value}</span>
					</Card>
				))}
			</motion.div>
			{/* Research Papers Chart */}
			<motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
				<Card className="mb-8">
					<h3 className="font-bold text-lg mb-4 text-[#2563eb]">Research Papers by Department</h3>
					<ResponsiveContainer width="100%" height={250}>
						<BarChart data={researchData}>
							<CartesianGrid strokeDasharray="3 3" />
							<XAxis dataKey="department" />
							<YAxis allowDecimals={false} />
							<Tooltip />
							<Bar dataKey="papers" fill="#6366f1" radius={[8,8,0,0]} />
						</BarChart>
					</ResponsiveContainer>
				</Card>
			</motion.div>
			{/* Quick Actions */}
			<motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="grid grid-cols-2 gap-6 mb-8">
				{quickActions.map((action, i) => (
					<button
						key={i}
						className="bg-[#2563eb] text-white rounded-xl shadow flex flex-col items-center justify-center p-6 hover:bg-blue-600 transition-colors font-semibold text-lg"
					>
						<span className="text-2xl mb-2">{action.icon}</span>
						{action.label}
					</button>
				))}
			</motion.div>
			{/* AI Insights */}
			<motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
				{aiInsights.map((insight, i) => (
					<Card key={i} className="flex flex-col gap-2 items-start hover:scale-105 transition-transform">
						<div className="flex items-center gap-2 mb-1">
							{insight.icon}
							<span className="font-bold text-gray-700">{insight.title}</span>
						</div>
						<span className="text-gray-500">{insight.desc}</span>
					</Card>
				))}
			</motion.div>
			{/* Recent Activity Feed */}
			<motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
				<Card className="mb-8">
					<h3 className="font-bold text-lg mb-4 text-[#2563eb]">Recent Activity</h3>
					<ul className="space-y-3">
						{activity.map((a, i) => (
							<li key={i} className="flex items-center gap-3 text-gray-700 animate-fade-in">
								<span className="text-xl text-[#2563eb]">{a.icon}</span>
								<span>{a.text}</span>
								<span className="ml-auto text-xs text-gray-400">{a.time}</span>
							</li>
						))}
					</ul>
				</Card>
			</motion.div>
		</Layout>
	);
}
