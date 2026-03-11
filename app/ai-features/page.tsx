import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { aiFeatures } from "@/lib/mockData";
import { ArrowRight, Sparkles, Zap, Brain } from "lucide-react";
import Link from "next/link";

export default function AIFeaturesPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/3 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-900/50 text-indigo-400 rounded-full px-4 py-2 text-sm font-semibold mb-6">
            <Brain className="w-4 h-4" />
            IVNAAS AI Intelligence Suite
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white font-outfit mb-6 leading-tight">
            7 AI Features That Will{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Revolutionize
            </span>{" "}
            Your Learning
          </h1>
          <p className="text-slate-400 text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
            Our AI doesn&apos;t just teach — it understands, adapts, predicts, and guides every learner to their full potential through 7 groundbreaking intelligent systems.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
            {["98% Satisfaction Rate", "24/7 Available", "50+ Languages", "Adaptive Learning"].map((stat) => (
              <div key={stat} className="flex items-center gap-2 text-slate-400">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>{stat}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Feature cards */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {aiFeatures.map((feature, i) => (
              <div
                key={feature.title}
                className="group glass-dark rounded-2xl p-7 card-hover cursor-pointer border border-white/5 hover:border-indigo-500/30 transition-all"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity`} />

                <div className="text-5xl mb-5 group-hover:scale-110 transition-transform">{feature.icon}</div>

                <div className="flex items-center gap-2 mb-3">
                  <h2 className="text-xl font-bold text-white">{feature.title}</h2>
                </div>

                <p className="text-slate-400 text-sm leading-relaxed mb-5">{feature.description}</p>

                {/* Capabilities */}
                <div className="space-y-2 mb-6">
                  {feature.capabilities.map((cap) => (
                    <div key={cap} className="flex items-center gap-2 text-sm text-slate-300">
                      <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${feature.color}`} />
                      {cap}
                    </div>
                  ))}
                </div>

                {/* Stats badge */}
                <div className="flex items-center justify-between">
                  <div className={`inline-flex items-center gap-1.5 bg-gradient-to-r ${feature.color} text-white text-xs font-bold px-3 py-1.5 rounded-full`}>
                    <Zap className="w-3 h-3" />
                    {feature.stats}
                  </div>
                  <Link href="/dashboard/student" className="text-slate-400 hover:text-white text-sm flex items-center gap-1 transition-colors group-hover:gap-2">
                    Try Now <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* ARIA demo section */}
          <div className="mt-16 glass-dark rounded-3xl p-8 border border-white/5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-indigo-900/50 text-indigo-400 rounded-full px-4 py-2 text-sm font-semibold mb-5">
                  🤖 Meet ARIA
                </div>
                <h2 className="text-3xl font-bold text-white font-outfit mb-4">
                  Your AI Academic Research & Intelligence Assistant
                </h2>
                <p className="text-slate-400 leading-relaxed mb-6">
                  ARIA is the world&apos;s most advanced educational AI. Trained on 500M+ academic papers, textbooks, and curricula from 10,000+ institutions worldwide.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Response Accuracy", value: "98.4%" },
                    { label: "Languages Supported", value: "52" },
                    { label: "Questions Answered", value: "1.2B+" },
                    { label: "Satisfaction Score", value: "4.97/5" },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-white/5 rounded-xl p-4">
                      <div className="text-2xl font-black text-white font-outfit">{stat.value}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chat Demo */}
              <div className="bg-slate-950/50 rounded-2xl p-5 border border-white/10">
                <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/10">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-lg">🤖</div>
                  <div>
                    <div className="text-white font-semibold">ARIA — AI Academic Assistant</div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                      <span className="text-green-400 text-xs">Online · Powered by Advanced AI</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    { who: "user", text: "Explain quantum entanglement using a simple analogy" },
                    { who: "ai", text: "Imagine you have two magic coins 🪙🪙 — when you flip one and it lands heads, the other instantly shows tails, no matter how far apart they are. This is quantum entanglement: two particles sharing a mysterious connection across space...", smart: true },
                    { who: "user", text: "Can you create a quiz on this topic?" },
                    { who: "ai", text: "Generating 5 custom quiz questions on Quantum Entanglement for your level... ✨", generating: true },
                  ].map((msg, i) => (
                    <div key={i} className={`flex gap-3 ${msg.who === "user" ? "justify-end" : ""}`}>
                      {msg.who === "ai" && (
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xs flex-shrink-0">🤖</div>
                      )}
                      <div className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${msg.who === "user" ? "bg-indigo-600 text-white rounded-tr-sm" : "bg-slate-800/80 text-slate-200 rounded-tl-sm"}`}>
                        {msg.text}
                        {msg.generating && (
                          <div className="flex gap-1 mt-2">
                            {[0, 1, 2].map((d) => (
                              <span key={d} className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: `${d * 0.2}s` }} />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <Link href="/dashboard/student" className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold px-10 py-4 rounded-xl hover:opacity-90 transition-opacity text-base shadow-lg shadow-indigo-500/30">
              Start Using AI Features Free <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
