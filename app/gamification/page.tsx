import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { badges, leaderboard } from "@/lib/mockData";
import { Trophy, Star, Zap, Target, Crown, Medal, TrendingUp, ArrowUp } from "lucide-react";

export default function GamificationPage() {
  const currentUser = { name: "Arjun Kumar", xp: 15420, level: 42, streak: 25, coins: 2840, rank: 3 };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-slate-950 to-purple-950">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-6xl mb-4">🏆</div>
          <h1 className="text-5xl md:text-6xl font-black text-white font-outfit mb-5">
            Level Up Your{" "}
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">Learning</span>
          </h1>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-10">
            Earn XP, unlock achievements, climb leaderboards, and compete with learners worldwide.
          </p>

          {/* Player stats */}
          <div className="inline-flex flex-wrap items-center justify-center gap-6 bg-white/5 backdrop-blur-sm rounded-2xl px-8 py-5 border border-white/10">
            {[
              { icon: "⭐", label: "Level", value: currentUser.level, sub: "XP Ninja" },
              { icon: "⚡", label: "XP Points", value: currentUser.xp.toLocaleString(), sub: "Total earned" },
              { icon: "🔥", label: "Day Streak", value: `${currentUser.streak} Days`, sub: "Keep it up!" },
              { icon: "🪙", label: "Coins", value: currentUser.coins.toLocaleString(), sub: "Spend in store" },
              { icon: "🏅", label: "Global Rank", value: `#${currentUser.rank}`, sub: "Top 0.1%" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className="text-white font-black text-xl font-outfit">{stat.value}</div>
                <div className="text-slate-400 text-xs">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 space-y-12">
        {/* XP Progress */}
        <div className="glass-dark rounded-2xl p-6 border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-white font-bold text-lg">Progress to Level {currentUser.level + 1}</h2>
              <p className="text-slate-400 text-sm">580 XP remaining to unlock new rewards</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-black text-yellow-400 font-outfit">Lv. {currentUser.level}</div>
              <div className="text-slate-400 text-xs">XP Ninja</div>
            </div>
          </div>
          <div className="h-4 bg-white/10 rounded-full overflow-hidden mb-2">
            <div className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full relative" style={{ width: "78%" }}>
              <div className="absolute inset-0 bg-white/20 rounded-full animate-pulse" />
            </div>
          </div>
          <div className="flex justify-between text-xs text-slate-400">
            <span>15,420 XP</span>
            <span>78% to Level 43</span>
            <span>16,000 XP</span>
          </div>
        </div>

        {/* Grid: Badges + Leaderboard */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Badges */}
          <div className="lg:col-span-3">
            <h2 className="text-white text-2xl font-bold font-outfit mb-6">🎖️ Achievements & Badges</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {badges.map((badge) => (
                <div
                  key={badge.id}
                  className={`glass-dark rounded-2xl p-5 text-center border transition-all ${badge.earned ? "border-yellow-500/30 hover:border-yellow-400/60 card-hover" : "border-white/5 opacity-50"}`}
                >
                  <div className={`text-4xl mb-3 ${!badge.earned ? "grayscale" : ""}`}>{badge.icon}</div>
                  <div className={`font-bold text-sm mb-1 ${badge.earned ? "text-white" : "text-slate-500"}`}>{badge.name}</div>
                  <div className={`text-xs mb-3 ${badge.earned ? "text-slate-400" : "text-slate-600"}`}>{badge.description}</div>
                  {badge.earned ? (
                    <div className="inline-flex items-center gap-1 bg-yellow-500/20 text-yellow-400 text-xs font-semibold px-2.5 py-1 rounded-full">
                      <Star className="w-3 h-3" /> Earned
                    </div>
                  ) : (
                    <div className="text-xs text-slate-600 mt-1">{badge.progress}% complete</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Leaderboard */}
          <div className="lg:col-span-2">
            <h2 className="text-white text-2xl font-bold font-outfit mb-6">👑 Global Leaderboard</h2>
            <div className="glass-dark rounded-2xl border border-white/10 overflow-hidden">
              <div className="flex border-b border-white/10">
                {["Weekly", "Monthly", "All Time"].map((tab, i) => (
                  <button key={tab} className={`flex-1 py-3 text-sm font-semibold ${i === 0 ? "text-white border-b-2 border-yellow-500" : "text-slate-400"}`}>{tab}</button>
                ))}
              </div>
              <div className="p-2">
                {leaderboard.map((user, i) => (
                  <div
                    key={user.name}
                    className={`flex items-center gap-3 p-3 rounded-xl mb-1 ${i === 2 ? "bg-indigo-900/40 border border-indigo-500/30" : "hover:bg-white/5"} transition-colors`}
                  >
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center font-black text-sm flex-shrink-0 ${
                      i === 0 ? "bg-yellow-500 text-white" : i === 1 ? "bg-slate-400 text-white" : i === 2 ? "bg-amber-700 text-white" : "bg-white/10 text-slate-400"
                    }`}>
                      {i === 0 ? "👑" : i === 1 ? "🥈" : i === 2 ? "🥉" : i + 1}
                    </div>
                    <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full object-cover" />
                    <div className="flex-1 min-w-0">
                      <div className={`text-sm font-semibold truncate ${i === 2 ? "text-indigo-300" : "text-white"}`}>
                        {user.name} {i === 2 && <span className="text-xs text-indigo-400">(You)</span>}
                      </div>
                      <div className="text-xs text-slate-400">{user.country} · Lv. {user.level}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-yellow-400">{user.xp.toLocaleString()}</div>
                      <div className="text-xs text-emerald-400 flex items-center gap-0.5 justify-end">
                        <ArrowUp className="w-3 h-3" />{user.streak}🔥
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Challenges */}
        <div>
          <h2 className="text-white text-2xl font-bold font-outfit mb-6">⚡ Active Challenges</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: "📚", title: "7-Day Study Streak", desc: "Study every day for 7 consecutive days", reward: "+500 XP", progress: 71, days: "5/7 days", color: "from-indigo-600 to-purple-600" },
              { icon: "🎯", title: "Perfect Score Week", desc: "Score 90%+ on 5 quizzes this week", reward: "+300 XP", progress: 60, days: "3/5 quizzes", color: "from-emerald-600 to-teal-600" },
              { icon: "🚀", title: "Course Completer", desc: "Finish 2 courses this month", reward: "+1000 XP", progress: 50, days: "1/2 courses", color: "from-amber-600 to-orange-600" },
            ].map((ch) => (
              <div key={ch.title} className="glass-dark rounded-2xl p-6 border border-white/10 card-hover">
                <div className="flex items-start gap-3 mb-4">
                  <div className="text-3xl">{ch.icon}</div>
                  <div>
                    <h3 className="text-white font-bold">{ch.title}</h3>
                    <p className="text-slate-400 text-sm mt-0.5">{ch.desc}</p>
                  </div>
                </div>
                <div className="mb-2">
                  <div className="flex justify-between text-xs text-slate-400 mb-1.5">
                    <span>{ch.days}</span>
                    <span>{ch.progress}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className={`h-full bg-gradient-to-r ${ch.color} rounded-full`} style={{ width: `${ch.progress}%` }} />
                  </div>
                </div>
                <div className={`mt-3 inline-flex items-center gap-1.5 bg-gradient-to-r ${ch.color} text-white text-xs font-bold px-3 py-1.5 rounded-full`}>
                  <Zap className="w-3 h-3" /> Reward: {ch.reward}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reward store */}
        <div>
          <h2 className="text-white text-2xl font-bold font-outfit mb-6">🏪 Coin Store</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { icon: "📅", name: "30-day Premium", price: 1000, type: "Subscription" },
              { icon: "🎭", name: "Custom Avatar Frame", price: 500, type: "Cosmetic" },
              { icon: "💡", name: "Hint Power-up ×10", price: 200, type: "Power-up" },
              { icon: "🎵", name: "Study Sounds Pack", price: 300, type: "Cosmetic" },
            ].map((item) => (
              <div key={item.name} className="glass-dark rounded-2xl p-5 text-center border border-white/10 card-hover">
                <div className="text-4xl mb-3">{item.icon}</div>
                <div className="text-white font-semibold text-sm mb-1">{item.name}</div>
                <div className="text-slate-400 text-xs mb-4">{item.type}</div>
                <button className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold text-sm py-2 rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5">
                  🪙 {item.price}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
