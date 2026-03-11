"use client";
import DashboardSidebar from "@/components/DashboardSidebar";
import { Bell, TrendingUp, Users, BookOpen, DollarSign, Star, Plus, Video, MoreVertical } from "lucide-react";
import { teacherStats } from "@/lib/mockData";
import Link from "next/link";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function TeacherDashboard() {
  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <DashboardSidebar role="teacher" />

      <div className="flex-1 ml-64 flex flex-col overflow-y-auto">
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-lg border-b border-slate-100 px-6 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-slate-900">Teacher Dashboard</h1>
            <p className="text-xs text-slate-400">Manage your courses and students</p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/classroom" className="flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-sm font-semibold px-4 py-2 rounded-xl hover:opacity-90">
              <Video className="w-4 h-4" /> Start Live Class
            </Link>
            <button className="flex items-center gap-2 btn-primary text-sm py-2">
              <Plus className="w-4 h-4" /> New Course
            </button>
            <button className="relative p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-600 flex items-center justify-center text-white font-bold text-sm">DR</div>
          </div>
        </header>

        <div className="flex-1 p-6 space-y-6">
          {/* Stats cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { label: "Total Students", value: teacherStats.totalStudents.toLocaleString(), change: "+12%", icon: Users, bg: "bg-emerald-50", iconColor: "text-emerald-600" },
              { label: "Active Courses", value: teacherStats.activeCourses, change: "+2 this month", icon: BookOpen, bg: "bg-indigo-50", iconColor: "text-indigo-600" },
              { label: "Total Revenue", value: `$${teacherStats.totalRevenue.toLocaleString()}`, change: "+18%", icon: DollarSign, bg: "bg-amber-50", iconColor: "text-amber-600" },
              { label: "Avg Rating", value: `${teacherStats.avgRating}★`, change: "1,240 reviews", icon: Star, bg: "bg-rose-50", iconColor: "text-rose-600" },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="bg-white rounded-2xl p-5 border border-slate-100 card-hover">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 ${stat.iconColor}`} />
                    </div>
                    <div className="flex items-center gap-1 text-emerald-500 text-xs font-semibold">
                      <TrendingUp className="w-3 h-3" /> {stat.change}
                    </div>
                  </div>
                  <div className="text-2xl font-black font-outfit text-slate-900">{stat.value}</div>
                  <div className="text-sm text-slate-500 mt-0.5">{stat.label}</div>
                </div>
              );
            })}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-100">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="font-bold text-slate-900">Monthly Revenue</h3>
                  <p className="text-xs text-slate-400">7-month performance</p>
                </div>
                <div className="text-right">
                  <div className="text-xl font-black text-slate-900">${teacherStats.monthlyRevenue.toLocaleString()}</div>
                  <div className="text-xs text-emerald-500 font-semibold">+14% vs last month</div>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={teacherStats.revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "#1e293b", border: "none", borderRadius: "12px", color: "#fff" }} />
                  <Bar dataKey="revenue" fill="#10b981" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-100">
              <h3 className="font-bold text-slate-900 mb-5">Course Performance</h3>
              <div className="space-y-3">
                {[
                  { name: "Advanced ML with Python", students: 1240, rating: 4.9, revenue: 12400, color: "from-indigo-500 to-purple-600" },
                  { name: "Data Science Bootcamp", students: 980, rating: 4.8, revenue: 9800, color: "from-blue-500 to-cyan-600" },
                  { name: "Neural Networks Deep Dive", students: 720, rating: 4.7, revenue: 7200, color: "from-emerald-500 to-teal-600" },
                  { name: "AI for Beginners", students: 480, rating: 4.9, revenue: 4800, color: "from-amber-500 to-orange-600" },
                ].map((course) => (
                  <div key={course.name} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${course.color} flex items-center justify-center text-white font-bold text-xs flex-shrink-0`}>
                      {course.name[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-slate-900 truncate">{course.name}</div>
                      <div className="text-xs text-slate-400">{course.students} students · ⭐ {course.rating}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-emerald-600">${course.revenue.toLocaleString()}</div>
                      <div className="text-xs text-slate-400">revenue</div>
                    </div>
                    <button className="p-1 text-slate-300 hover:text-slate-600">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Student performance table */}
          <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-900">Student Performance Overview</h3>
              <button className="text-xs text-indigo-600 font-semibold">Export Report</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    {["Student", "Progress", "Last Active", "Grade", "Status", "Action"].map((h) => (
                      <th key={h} className="text-left px-6 py-3.5 text-xs font-semibold text-slate-400 uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {teacherStats.studentPerformance.map((student) => (
                    <tr key={student.name} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
                            {student.name.split(" ").map((n: string) => n[0]).join("")}
                          </div>
                          <span className="text-sm font-semibold text-slate-900">{student.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" style={{ width: `${student.progress}%` }} />
                          </div>
                          <span className="text-xs text-slate-600">{student.progress}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">2 days ago</td>
                      <td className="px-6 py-4">
                        <span className={`text-sm font-bold ${student.grade.includes("A") ? "text-emerald-600" : student.grade.includes("B") ? "text-blue-600" : student.grade.includes("C") ? "text-amber-600" : "text-red-600"}`}>
                          {student.grade}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${student.status === "Active" ? "bg-emerald-100 text-emerald-700" : student.status === "At Risk" ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-500"}`}>
                          {student.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button className="text-xs text-indigo-600 font-semibold hover:text-indigo-800">View Details</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white">
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div>
                <h3 className="text-lg font-bold mb-2">🤖 AI Lesson Planner</h3>
                <p className="text-indigo-100 text-sm max-w-lg">Generate complete lesson plans, quizzes, and curriculum for any topic in seconds.</p>
              </div>
              <Link href="/ai-features" className="flex items-center gap-2 bg-white text-indigo-600 font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-indigo-50 transition-colors">
                Try AI Planner →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
