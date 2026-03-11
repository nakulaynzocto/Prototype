"use client";
import DashboardSidebar from "@/components/DashboardSidebar";
import { Bell, Search, ChevronRight, Play, Clock, Flame, Star, Brain, TrendingUp, BookOpen, Award } from "lucide-react";
import { studentAnalytics, upcomingClasses, courses, badges } from "@/lib/mockData";
import Link from "next/link";
import {
  AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

export default function StudentDashboard() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const weekData = studentAnalytics.weeklyProgress.map((v, i) => ({ day: days[i], progress: v }));

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900 overflow-hidden">
      <DashboardSidebar role="student" />

      <div className="flex-1 ml-64 flex flex-col min-h-screen overflow-y-auto">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-lg border-b border-slate-100 px-6 py-3 flex items-center justify-between">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search courses, topics..."
              className="pl-9 pr-4 py-2 text-sm bg-slate-100 text-slate-700 rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-64"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-sm">AS</div>
              <div>
                <div className="text-sm font-semibold text-slate-800">Aarav Singh</div>
                <div className="text-xs text-slate-400">Level 12 · 8,750 XP</div>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 p-6 space-y-6">
          {/* Welcome banner */}
          <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 rounded-2xl p-6 text-white relative overflow-hidden">
            <div className="relative z-10">
              <div className="text-indigo-200 text-sm mb-1">Good morning! 🌟</div>
              <h1 className="text-2xl font-bold font-outfit mb-2">Welcome back, Aarav!</h1>
              <p className="text-indigo-100 text-sm mb-4">You&apos;re on a <strong>15-day streak</strong>! Keep going to unlock the Flame Master badge.</p>
              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex items-center gap-2 bg-white/20 rounded-xl px-3 py-2">
                  <Flame className="w-4 h-4 text-orange-300" />
                  <span className="text-sm font-bold">15 Day Streak</span>
                </div>
                <div className="flex items-center gap-2 bg-white/20 rounded-xl px-3 py-2">
                  <Star className="w-4 h-4 text-yellow-300" />
                  <span className="text-sm font-bold">8,750 XP</span>
                </div>
                <Link href="/ai-features" className="flex items-center gap-1.5 bg-white text-indigo-600 text-sm font-bold px-4 py-2 rounded-xl hover:bg-indigo-50 transition-colors">
                  <Brain className="w-4 h-4" /> Ask AI Tutor
                </Link>
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Hours Learned", value: `${studentAnalytics.totalHours}h`, icon: Clock, bg: "bg-indigo-50", iconColor: "text-indigo-600" },
              { label: "Courses Done", value: studentAnalytics.coursesCompleted, icon: BookOpen, bg: "bg-emerald-50", iconColor: "text-emerald-600" },
              { label: "Assignments", value: studentAnalytics.assignmentsSubmitted, icon: Star, bg: "bg-orange-50", iconColor: "text-orange-600" },
              { label: "Badges Earned", value: studentAnalytics.badges, icon: Award, bg: "bg-purple-50", iconColor: "text-purple-600" },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="bg-white rounded-2xl p-5 border border-slate-100 card-hover">
                  <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                    <Icon className={`w-5 h-5 ${stat.iconColor}`} />
                  </div>
                  <div className="text-2xl font-black text-slate-900 font-outfit">{stat.value}</div>
                  <div className="text-sm text-slate-500 mt-0.5">{stat.label}</div>
                </div>
              );
            })}
          </div>

          {/* Charts row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-100">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="font-bold text-slate-900">Learning Progress</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Weekly study performance (%)</p>
                </div>
                <div className="flex items-center gap-1.5 text-emerald-500 text-sm font-semibold">
                  <TrendingUp className="w-4 h-4" /> +18% this week
                </div>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={weekData}>
                  <defs>
                    <linearGradient id="progGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "#1e293b", border: "none", borderRadius: "12px", color: "#fff" }} />
                  <Area type="monotone" dataKey="progress" stroke="#6366f1" strokeWidth={2} fill="url(#progGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-100">
              <h3 className="font-bold text-slate-900 mb-5">Subject Progress</h3>
              <div className="space-y-4">
                {studentAnalytics.subjectProgress.map((sub) => (
                  <div key={sub.subject}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-sm text-slate-700">{sub.subject}</span>
                      <span className="text-sm font-bold text-slate-900">{sub.progress}%</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${sub.progress}%`, backgroundColor: sub.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Content row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-100">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-slate-900">Upcoming Classes</h3>
                <button className="text-xs text-indigo-600 font-semibold">View all</button>
              </div>
              <div className="space-y-3">
                {upcomingClasses.map((cls) => (
                  <div key={cls.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group">
                    <div className={`w-2.5 h-10 rounded-full ${cls.color} flex-shrink-0`} />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-slate-900 truncate">{cls.subject}</div>
                      <div className="text-xs text-slate-400">{cls.teacher} · {cls.duration}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-bold text-slate-700">{cls.time}</div>
                      <div className="text-xs text-slate-400">{cls.date}</div>
                    </div>
                    <Link href="/classroom">
                      <Play className="w-4 h-4 text-slate-300 group-hover:text-indigo-600 transition-colors" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-100">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-slate-900">Continue Learning</h3>
                <Link href="/courses" className="text-xs text-indigo-600 font-semibold flex items-center gap-1">
                  All courses <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {courses.slice(0, 4).map((course) => (
                  <div key={course.id} className="flex gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer border border-slate-100">
                    <img src={course.image} alt={course.title} className="w-16 h-14 rounded-lg object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold text-slate-900 line-clamp-2 mb-1 leading-tight">{course.title}</div>
                      <div className="text-xs text-slate-400 mb-2">{course.instructor}</div>
                      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" style={{ width: `${30 + course.id * 10}%` }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Badges */}
          <div className="bg-white rounded-2xl p-6 border border-slate-100">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-slate-900">Achievement Badges</h3>
              <Link href="/gamification" className="text-xs text-indigo-600 font-semibold">View leaderboard</Link>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
              {badges.map((badge) => (
                <div key={badge.id} className={`text-center p-3 rounded-xl hover:scale-105 transition-transform cursor-pointer ${!badge.earned ? "opacity-40 grayscale" : ""}`}>
                  <div className={`w-12 h-12 mx-auto rounded-xl bg-gradient-to-br ${badge.color} flex items-center justify-center text-xl mb-2 shadow-lg`}>
                    {badge.icon}
                  </div>
                  <div className="text-xs font-semibold text-slate-700 text-center leading-tight">{badge.name}</div>
                  {!badge.earned && <div className="text-xs text-slate-400 mt-0.5">Locked</div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
