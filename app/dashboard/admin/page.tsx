"use client";
import DashboardSidebar from "@/components/DashboardSidebar";
import { Bell, Users, BookOpen, DollarSign, TrendingUp, Shield, CheckCircle, Clock, XCircle, Search, Filter } from "lucide-react";
import { adminStats } from "@/lib/mockData";
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const pendingTeachers = [
  { name: "Dr. Priya Kapoor", subject: "Mathematics", institution: "Delhi IIT", applied: "2 days ago", experience: "8 years" },
  { name: "Prof. James Lee", subject: "Physics", institution: "Oxford", applied: "1 day ago", experience: "12 years" },
  { name: "Ms. Amara Osei", subject: "Biology", institution: "Harvard", applied: "5 hours ago", experience: "5 years" },
];

const COLORS = ["#6366f1", "#8b5cf6", "#3b82f6", "#10b981"];

export default function AdminDashboard() {
  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <DashboardSidebar role="admin" />

      <div className="flex-1 ml-64 flex flex-col overflow-y-auto">
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-lg border-b border-slate-100 px-6 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-slate-900">Admin Dashboard</h1>
            <p className="text-xs text-slate-400">Platform Overview — Real-time Analytics</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-red-50 text-red-600 text-xs font-semibold px-3 py-1.5 rounded-full">
              <Shield className="w-3.5 h-3.5" /> System Healthy
            </div>
            <button className="relative p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-red-600 to-rose-600 flex items-center justify-center text-white font-bold text-sm">AD</div>
          </div>
        </header>

        <div className="flex-1 p-6 space-y-6">
          {/* Key Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { label: "Total Users", value: adminStats.totalUsers.toLocaleString(), change: `+${adminStats.growthRate}%`, icon: Users, bg: "bg-indigo-50", iconColor: "text-indigo-600" },
              { label: "Active Students", value: adminStats.activeStudents.toLocaleString(), change: "+3,200 this week", icon: BookOpen, bg: "bg-emerald-50", iconColor: "text-emerald-600" },
              { label: "Monthly Revenue", value: `$${(adminStats.monthlyRevenue / 1000).toFixed(0)}K`, change: "+22% vs last month", icon: DollarSign, bg: "bg-amber-50", iconColor: "text-amber-600" },
              { label: "Pending Approvals", value: adminStats.pendingApprovals, change: "Teacher applications", icon: Clock, bg: "bg-red-50", iconColor: "text-red-600" },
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
                  <div className="text-2xl font-black text-slate-900 font-outfit">{stat.value}</div>
                  <div className="text-sm text-slate-500 mt-0.5">{stat.label}</div>
                </div>
              );
            })}
          </div>

          {/* Secondary metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Total Courses", value: adminStats.totalCourses.toLocaleString() },
              { label: "Expert Teachers", value: adminStats.totalTeachers.toLocaleString() },
              { label: "Partner Institutions", value: adminStats.activeInstitutions },
              { label: "Courses Passing Rate", value: "78%" },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-xl p-4 border border-slate-100 text-center">
                <div className="text-xl font-black text-indigo-600 font-outfit">{s.value}</div>
                <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* User growth */}
            <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-100">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="font-bold text-slate-900">User Growth</h3>
                  <p className="text-xs text-slate-400">Total registered users over time</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-black text-slate-900">{adminStats.totalUsers.toLocaleString()}</div>
                  <div className="text-xs text-emerald-500 font-semibold">All-time users</div>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={adminStats.userGrowth}>
                  <defs>
                    <linearGradient id="adminGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "#1e293b", border: "none", borderRadius: "12px", color: "#fff" }} />
                  <Area type="monotone" dataKey="users" stroke="#6366f1" strokeWidth={2} fill="url(#adminGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Revenue breakdown */}
            <div className="bg-white rounded-2xl p-6 border border-slate-100">
              <h3 className="font-bold text-slate-900 mb-5">Revenue Breakdown</h3>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={adminStats.revenueByCategory} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value">
                    {adminStats.revenueByCategory.map((entry, index) => (
                      <Cell key={entry.category} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: "#1e293b", border: "none", borderRadius: "12px", color: "#fff" }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 mt-2">
                {adminStats.revenueByCategory.map((item, i) => (
                  <div key={item.category} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                      <span className="text-slate-600">{item.category}</span>
                    </div>
                    <span className="font-semibold text-slate-900">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Teacher approval */}
          <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900">Teacher Approval Queue</h3>
                <p className="text-xs text-slate-400 mt-0.5">{adminStats.pendingApprovals} applications pending review</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input type="text" placeholder="Search applicants..." className="pl-9 pr-4 py-2 text-sm bg-slate-100 rounded-xl focus:outline-none w-48" />
                </div>
                <button className="p-2 text-slate-400 hover:text-slate-600 bg-slate-100 rounded-lg">
                  <Filter className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    {["Applicant", "Subject", "Institution", "Experience", "Applied", "Actions"].map((h) => (
                      <th key={h} className="text-left px-6 py-3.5 text-xs font-semibold text-slate-400 uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {pendingTeachers.map((teacher) => (
                    <tr key={teacher.name} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
                            {teacher.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                          </div>
                          <span className="text-sm font-semibold text-slate-900">{teacher.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">{teacher.subject}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{teacher.institution}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{teacher.experience}</td>
                      <td className="px-6 py-4 text-sm text-slate-400">{teacher.applied}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button className="flex items-center gap-1 bg-emerald-100 text-emerald-700 text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-emerald-200 transition-colors">
                            <CheckCircle className="w-3.5 h-3.5" /> Approve
                          </button>
                          <button className="flex items-center gap-1 bg-red-100 text-red-600 text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-red-200 transition-colors">
                            <XCircle className="w-3.5 h-3.5" /> Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
