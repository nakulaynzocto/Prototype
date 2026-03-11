import Link from "next/link";
import Image from "next/image";
import { Play, ArrowRight, Sparkles, Users, BookOpen, Globe, Star, Zap, CheckCircle } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 flex items-center overflow-hidden pt-16">

      {/* Animated background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1.5s" }} />
        <div className="absolute -bottom-20 left-1/3 w-[400px] h-[400px] bg-blue-600/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "3s" }} />
        {/* Grid lines overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px"
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left: Text content */}
          <div className="text-left">
            {/* Live badge */}
            <div className="inline-flex items-center gap-2.5 bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 rounded-full px-4 py-2 text-sm font-medium mb-8">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-400" />
              </span>
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Powered by Advanced AI — The Future of Education</span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-6xl xl:text-7xl font-black text-white mb-6 leading-[1.05] font-outfit tracking-tight">
              Transform{" "}
              <span className="relative">
                <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Learning
                </span>
                <svg className="absolute -bottom-2 left-0 w-full" height="6" viewBox="0 0 200 6" preserveAspectRatio="none">
                  <path d="M0 3 Q50 0 100 3 Q150 6 200 3" stroke="url(#underlineGrad)" strokeWidth="3" fill="none" strokeLinecap="round" />
                  <defs>
                    <linearGradient id="underlineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#818cf8" />
                      <stop offset="100%" stopColor="#f472b6" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
              {" "}with{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                AI-Powered
              </span>
              <br />Education
            </h1>

            <p className="text-lg md:text-xl text-slate-300 max-w-xl mb-8 leading-relaxed">
              IVNAAS connects <strong className="text-white">2.4M+ learners</strong> across 195 countries through personalized AI tutors, live classrooms, and adaptive learning paths.
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-3 mb-8">
              {[
                { icon: CheckCircle, text: "Free forever plan", color: "text-emerald-400" },
                { icon: CheckCircle, text: "No credit card needed", color: "text-emerald-400" },
                { icon: CheckCircle, text: "Cancel anytime", color: "text-emerald-400" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-1.5 text-sm font-medium text-slate-200">
                  <item.icon className={`w-4 h-4 ${item.color}`} />
                  {item.text}
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-12">
              <Link
                href="/dashboard/student"
                className="group flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold px-8 py-4 rounded-2xl shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-all duration-300 hover:-translate-y-1 text-base"
              >
                Start Learning Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="group flex items-center gap-3 text-white font-semibold px-6 py-4 rounded-2xl border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all duration-300">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/40 group-hover:scale-110 transition-transform">
                  <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                </div>
                Watch Demo
              </button>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2.5">
                {[
                  "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
                  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
                  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
                  "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=40&h=40&fit=crop&crop=face",
                ].map((avatar, i) => (
                  <img
                    key={i}
                    src={avatar}
                    alt="learner"
                    className="w-9 h-9 rounded-full border-2 border-slate-900 object-cover"
                  />
                ))}
                <div className="w-9 h-9 rounded-full border-2 border-slate-900 bg-indigo-600 flex items-center justify-center text-white text-xs font-bold">+</div>
              </div>
              <div>
                <div className="flex items-center gap-1 mb-0.5">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />)}
                  <span className="text-white font-bold text-sm ml-1">4.9/5</span>
                </div>
                <div className="text-slate-300 text-xs">from 48,000+ reviews</div>
              </div>
            </div>
          </div>

          {/* Right: Image + floating cards */}
          <div className="relative hidden lg:block">
            {/* Main hero image */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-indigo-500/20 border border-white/10">
              <Image
                src="/images/hero-dashboard.png"
                alt="IVNAAS AI Learning Platform"
                width={700}
                height={500}
                className="w-full h-auto object-cover"
                priority
              />
              {/* Gradient overlay at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
            </div>

            {/* Floating card: AI Tutor */}
            <div className="absolute -left-10 top-8 bg-slate-900/95 backdrop-blur-xl rounded-2xl p-4 shadow-2xl border border-white/10 w-52 animate-float">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-sm">🤖</div>
                <div>
                  <div className="text-white text-xs font-bold">ARIA AI Tutor</div>
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-green-400 text-[10px]">Online now</span>
                  </div>
                </div>
              </div>
              <div className="bg-indigo-600/20 rounded-lg p-2.5 text-indigo-300 text-xs leading-relaxed">
                &ldquo;Explain backpropagation like I&apos;m 10 years old...&rdquo;
              </div>
              <div className="text-slate-400 text-[10px] mt-2">Just answered · 98% helpful</div>
            </div>

            {/* Floating card: Progress */}
            <div className="absolute -right-8 top-1/3 bg-slate-900/95 backdrop-blur-xl rounded-2xl p-4 shadow-2xl border border-white/10 w-52 animate-float" style={{ animationDelay: "1.5s" }}>
              <div className="text-xs text-emerald-400 font-semibold mb-2 flex items-center gap-1">
                <Zap className="w-3 h-3" /> Weekly Progress
              </div>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex-1 bg-white/10 rounded-full h-2.5">
                  <div className="bg-gradient-to-r from-emerald-400 to-teal-400 h-2.5 rounded-full" style={{ width: "78%" }} />
                </div>
                <span className="text-white text-sm font-bold">78%</span>
              </div>
              <div className="text-slate-400 text-[10px]">Advanced ML · Week 6 of 8</div>
              <div className="text-white text-xs font-bold mt-1">🔥 12-day streak!</div>
            </div>

            {/* Floating card: Achievement */}
            <div className="absolute -left-6 bottom-16 bg-slate-900/95 backdrop-blur-xl rounded-2xl p-4 shadow-2xl border border-white/10 w-48 animate-float" style={{ animationDelay: "0.8s" }}>
              <div className="text-xs text-yellow-400 font-semibold mb-1">🏆 New Achievement!</div>
              <div className="text-white text-sm font-bold">Speed Learner</div>
              <div className="text-slate-400 text-xs mt-1">+500 XP · Level 12 unlocked</div>
              <div className="flex gap-1 mt-2">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />)}
              </div>
            </div>

            {/* Floating card: Students */}
            <div className="absolute right-0 -bottom-4 bg-slate-900/95 backdrop-blur-xl rounded-2xl px-4 py-3 shadow-2xl border border-white/10 animate-float" style={{ animationDelay: "2.5s" }}>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center">
                  <Users className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-white font-bold text-sm">2.4M+ Learners</div>
                  <div className="text-slate-400 text-xs">Across 195 countries</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Users, value: "2.4M+", label: "Active Learners", color: "text-indigo-400", bg: "bg-indigo-500/10 border-indigo-500/20" },
            { icon: BookOpen, value: "50K+", label: "Expert Courses", color: "text-purple-400", bg: "bg-purple-500/10 border-purple-500/20" },
            { icon: Globe, value: "195", label: "Countries Served", color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
            { icon: Star, value: "98%", label: "Satisfaction Rate", color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
          ].map(({ icon: Icon, value, label, color, bg }) => (
            <div key={label} className={`${bg} border rounded-2xl p-5 text-center backdrop-blur-sm hover:scale-105 transition-transform cursor-default`}>
              <Icon className={`w-6 h-6 mx-auto mb-2 ${color}`} />
              <div className="text-2xl md:text-3xl font-black text-white font-outfit">{value}</div>
              <div className="text-xs font-semibold text-slate-300 mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
