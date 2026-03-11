"use client";
import { ReactNode } from "react";
import { Bell, Search, Settings, ChevronRight } from "lucide-react";
import Link from "next/link";

interface DashboardHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumb?: { label: string; href?: string }[];
  children?: ReactNode;
}

export default function DashboardHeader({ title, subtitle, breadcrumb, children }: DashboardHeaderProps) {
  return (
    <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
      <div>
        {breadcrumb && (
          <div className="flex items-center gap-1 text-xs text-slate-500 mb-1">
            {breadcrumb.map((item, i) => (
              <span key={i} className="flex items-center gap-1">
                {i > 0 && <ChevronRight className="w-3 h-3" />}
                {item.href ? (
                  <Link href={item.href} className="hover:text-indigo-600 transition-colors">{item.label}</Link>
                ) : (
                  <span className="text-slate-800 font-medium">{item.label}</span>
                )}
              </span>
            ))}
          </div>
        )}
        <h1 className="text-xl font-bold text-slate-800">{title}</h1>
        {subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-3">
        {children}
        <div className="relative hidden sm:block">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search..."
            className="pl-9 pr-4 py-2 bg-slate-100 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 w-48"
          />
        </div>
        <button className="relative p-2 rounded-lg hover:bg-slate-100 transition-all text-slate-500">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <button className="p-2 rounded-lg hover:bg-slate-100 transition-all text-slate-500">
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
