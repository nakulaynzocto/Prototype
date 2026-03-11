"use client";
import DashboardSidebar from "@/components/DashboardSidebar";
import { Bell, TrendingUp, Calendar, MessageCircle, FileText, Activity, CheckCircle, AlertTriangle } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis } from "recharts";

const childrenData = [
  {
    name: "Arjun Kumar",
    grade: "8th Grade",
    school: "Delhi Public School",
    attendance: 94,
    performance: 87,
    streak: 12,
    avatar: "AK",
    color: "from-indigo-500 to-purple-600",
    subjects: [
      { name: "Math", score: 92 }, { name: "Science", score: 85 },
      { name: "English", score: 88 }, { name: "History", score: 79 }, { name: "CS", score: 96 }
    ],
    weeklyProgress: [75, 82, 78, 88, 92, 85, 90],
    recentActivity: [
      { action: "Completed Math Assignment", time: "2 hours ago", status: "success" },
      { action: "Attended Physics Live Class", time: "Yesterday", status: "success" },
      { action: "Missed English Assignment", time: "3 days ago", status: "warning" },
    ]
  }
];

export default function ParentDashboard() {
  const child = childrenData[0];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const weekData = child.weeklyProgress.map((v, i) => ({ day: days[i], score: v }));

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <DashboardSidebar role="parent" />

      <div className="flex-1 ml-64 flex flex-col overflow-y-auto">
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-lg border-b border-slate-100 px-6 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-slate-900">Parent Dashboard</h1>
            <p className="text-xs text-slate-400">Monitor your child&apos;s learning journey</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-600 text-white text-sm font-semibold px-4 py-2 rounded-xl hover:opacity-90">
              <MessageCircle className="w-4 h-4" /> Message Teacher
            </button>
            <button className="relative p-2 text-slate-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center text-white font-bold text-sm">MK</div>
          </div>
        </header>

        <div className="flex-1 p-6 space-y-6">
          {/* Child card */}
          <div className="bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 rounded-2xl p-6 text-white">
            <div className="flex items-center gap-4 flex-wrap">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${child.color} flex items-center justify-center text-white font-black text-xl shadow-lg`}>
                {child.avatar}
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold font-outfit">{child.name}</h2>
                <p className="text-orange-100">{child.grade} · {child.school}</p>
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-1.5 bg-white/20 rounded-lg px-3 py-1.5 text-sm font-semibold">
                    📊 {child.performance}% Avg Score
                  </div>
                  <div className="flex items-center gap-1.5 bg-white/20 rounded-lg px-3 py-1.5 text-sm font-semibold">
                    🗓️ {child.attendance}% Attendance
                  </div>
                  <div className="flex items-center gap-1.5 bg-white/20 rounded-lg px-3 py-1.5 text-sm font-semibold">
                    🔥 {child.streak}-Day Streak
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Key metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Overall Score", value: `${child.performance}%`, change: "+5% this month", icon: TrendingUp, bg: "bg-indigo-50", iconColor: "text-indigo-600" },
              { label: "Attendance Rate", value: `${child.attendance}%`, change: "4/5 days this week", icon: Calendar, bg: "bg-emerald-50", iconColor: "text-emerald-600" },
              { label: "Assignments Done", value: "48/52", change: "4 pending", icon: FileText, bg: "bg-amber-50", iconColor: "text-amber-600" },
              { label: "Behavior Score", value: "A+", change: "Excellent behavior", icon: Activity, bg: "bg-purple-50", iconColor: "text-purple-600" },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="bg-white rounded-2xl p-5 border border-slate-100 card-hover">
                  <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                    <Icon className={`w-5 h-5 ${stat.iconColor}`} />
                  </div>
                  <div className="text-2xl font-black text-slate-900 font-outfit">{stat.value}</div>
                  <div className="text-sm text-slate-500 mt-0.5">{stat.label}</div>
                  <div className="text-xs text-emerald-500 font-semibold mt-1">{stat.change}</div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Performance chart */}
            <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-100">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-slate-900">Weekly Performance</h3>
                <select className="text-xs text-slate-500 border border-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none">
                  <option>This Week</option>
                  <option>Last Month</option>
                </select>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={weekData}>
                  <defs>
                    <linearGradient id="parentGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} domain={[50, 100]} />
                  <Tooltip contentStyle={{ background: "#1e293b", border: "none", borderRadius: "12px", color: "#fff" }} />
                  <Area type="monotone" dataKey="score" stroke="#f97316" strokeWidth={2} fill="url(#parentGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Subject breakdown */}
            <div className="bg-white rounded-2xl p-6 border border-slate-100">
              <h3 className="font-bold text-slate-900 mb-5">Subject Scores</h3>
              <div className="space-y-3">
                {child.subjects.map((sub) => (
                  <div key={sub.name}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm text-slate-700">{sub.name}</span>
                      <span className="text-sm font-bold text-slate-900">{sub.score}%</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${sub.score >= 90 ? "bg-emerald-500" : sub.score >= 80 ? "bg-blue-500" : sub.score >= 70 ? "bg-amber-500" : "bg-red-500"}`}
                        style={{ width: `${sub.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent activity + Teacher messages */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-100">
              <h3 className="font-bold text-slate-900 mb-5">Recent Activity</h3>
              <div className="space-y-3">
                {child.recentActivity.map((activity, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                    {activity.status === "success" ? (
                      <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0" />
                    )}
                    <div className="flex-1">
                      <div className="text-sm font-medium text-slate-900">{activity.action}</div>
                      <div className="text-xs text-slate-400">{activity.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weekly report */}
            <div className="bg-white rounded-2xl p-6 border border-slate-100">
              <h3 className="font-bold text-slate-900 mb-5">Weekly Progress Report</h3>
              <div className="space-y-4">
                {[
                  { label: "Study Time", value: "28 hours", target: "30 hours", percent: 93 },
                  { label: "Assignments Submitted", value: "5 of 6", target: "6 assignments", percent: 83 },
                  { label: "Quiz Scores Average", value: "87%", target: "Target: 85%", percent: 87 },
                  { label: "Attendance", value: "4 of 5 days", target: "5 days", percent: 80 },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between items-center mb-1.5">
                      <div>
                        <span className="text-sm font-semibold text-slate-900">{item.label}</span>
                        <span className="text-xs text-slate-400 ml-2">{item.value}</span>
                      </div>
                      <span className="text-xs text-slate-400">{item.target}</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${item.percent >= 90 ? "bg-emerald-500" : item.percent >= 80 ? "bg-blue-500" : "bg-amber-500"}`}
                        style={{ width: `${item.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <button className="mt-5 w-full bg-orange-50 text-orange-600 font-semibold text-sm py-2.5 rounded-xl hover:bg-orange-100 transition-colors">
                Download Full Report (PDF)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
