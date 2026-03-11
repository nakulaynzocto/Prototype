"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  GraduationCap,
  LayoutDashboard,
  BookOpen,
  Video,
  FileText,
  BarChart3,
  Trophy,
  Brain,
  Calendar,
  Bell,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Users,
  DollarSign,
  ShieldCheck,
  PenTool,
  Star,
  Activity,
  Package,
} from "lucide-react";

interface NavItem {
  icon: React.ElementType;
  label: string;
  href: string;
  badge?: string | number;
}

interface SidebarProps {
  role: "student" | "teacher" | "parent" | "admin";
}

const navItems: Record<string, NavItem[]> = {
  student: [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard/student" },
    { icon: BookOpen, label: "My Courses", href: "/courses", badge: "12" },
    { icon: Video, label: "Live Classes", href: "/classroom" },
    { icon: Brain, label: "AI Tutor", href: "/ai-features" },
    { icon: FileText, label: "Assignments", href: "#", badge: "3" },
    { icon: PenTool, label: "Exams", href: "/exams" },
    { icon: BarChart3, label: "Analytics", href: "#" },
    { icon: Trophy, label: "Gamification", href: "/gamification" },
    { icon: Calendar, label: "Schedule", href: "#" },
    { icon: Bell, label: "Notifications", href: "#", badge: "5" },
  ],
  teacher: [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard/teacher" },
    { icon: BookOpen, label: "My Courses", href: "/courses" },
    { icon: Users, label: "Students", href: "#" },
    { icon: Video, label: "Live Classes", href: "/classroom" },
    { icon: FileText, label: "Assignments", href: "#" },
    { icon: Brain, label: "AI Planner", href: "/ai-features" },
    { icon: BarChart3, label: "Analytics", href: "#" },
    { icon: DollarSign, label: "Revenue", href: "#" },
    { icon: Calendar, label: "Schedule", href: "#" },
    { icon: Bell, label: "Notifications", href: "#", badge: "2" },
  ],
  parent: [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard/parent" },
    { icon: Users, label: "My Children", href: "#" },
    { icon: BarChart3, label: "Performance", href: "#" },
    { icon: Calendar, label: "Attendance", href: "#" },
    { icon: Activity, label: "Progress Reports", href: "#" },
    { icon: Video, label: "Teacher Chats", href: "#" },
    { icon: Bell, label: "Notifications", href: "#", badge: "4" },
  ],
  admin: [
    { icon: LayoutDashboard, label: "Overview", href: "/dashboard/admin" },
    { icon: Users, label: "User Management", href: "#", badge: "47" },
    { icon: BookOpen, label: "Course Moderation", href: "#" },
    { icon: Package, label: "Institutions", href: "#" },
    { icon: DollarSign, label: "Revenue", href: "#" },
    { icon: Star, label: "Scholarships", href: "#" },
    { icon: ShieldCheck, label: "Security", href: "#" },
    { icon: BarChart3, label: "Analytics", href: "#" },
    { icon: Bell, label: "Notifications", href: "#", badge: "12" },
  ],
};

const roleConfig = {
  student: { color: "from-indigo-600 to-purple-600", label: "Student" },
  teacher: { color: "from-emerald-600 to-teal-600", label: "Teacher" },
  parent: { color: "from-orange-600 to-amber-600", label: "Parent" },
  admin: { color: "from-red-600 to-rose-600", label: "Administrator" },
};

export default function DashboardSidebar({ role }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const items = navItems[role] || navItems.student;
  const config = roleConfig[role];

  return (
    <aside
      className={`fixed left-0 top-0 h-screen z-40 bg-white dark:bg-slate-950 border-r border-slate-100 dark:border-slate-800 transition-all duration-300 flex flex-col ${
        collapsed ? "w-16" : "w-64"
      }`}
    >
      {/* Logo */}
      <div className="p-4 flex items-center justify-between border-b border-slate-100 dark:border-slate-800 h-16">
        {!collapsed && (
          <Link href="/" className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${config.color} flex items-center justify-center`}>
              <GraduationCap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-base font-outfit gradient-text">IVNAAS</span>
          </Link>
        )}
        {collapsed && (
          <Link href="/">
            <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${config.color} flex items-center justify-center mx-auto`}>
              <GraduationCap className="w-4 h-4 text-white" />
            </div>
          </Link>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 transition-colors ml-auto"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* User Profile */}
      {!collapsed && (
        <div className="p-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${config.color} flex items-center justify-center font-bold text-white text-sm flex-shrink-0`}>
              {role === "student" ? "AS" : role === "teacher" ? "DR" : role === "parent" ? "MK" : "AD"}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-slate-800 dark:text-white truncate">
                {role === "student" ? "Aarav Singh" : role === "teacher" ? "Dr. Sarah Chen" : role === "parent" ? "Mr. Kumar" : "Admin Panel"}
              </div>
              <div className={`text-xs font-medium bg-gradient-to-r ${config.color} bg-clip-text text-transparent`}>
                {config.label}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {items.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`sidebar-link ${isActive ? "active" : ""} ${collapsed ? "justify-center px-0" : ""}`}
              title={collapsed ? item.label : ""}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {!collapsed && (
                <>
                  <span className="flex-1 truncate">{item.label}</span>
                  {item.badge && (
                    <span className={`text-xs px-1.5 py-0.5 rounded-full ${isActive ? "bg-white/20 text-white" : "bg-indigo-100 text-indigo-600"} font-semibold`}>
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom actions */}
      <div className="p-3 border-t border-slate-100 dark:border-slate-800 space-y-1">
        <Link href="#" className={`sidebar-link ${collapsed ? "justify-center px-0" : ""}`} title={collapsed ? "Settings" : ""}>
          <Settings className="w-4 h-4 flex-shrink-0" />
          {!collapsed && <span>Settings</span>}
        </Link>
        <Link href="/" className={`sidebar-link text-red-500 hover:text-red-600 hover:bg-red-50 ${collapsed ? "justify-center px-0" : ""}`} title={collapsed ? "Logout" : ""}>
          <LogOut className="w-4 h-4 flex-shrink-0" />
          {!collapsed && <span>Logout</span>}
        </Link>
      </div>
    </aside>
  );
}
