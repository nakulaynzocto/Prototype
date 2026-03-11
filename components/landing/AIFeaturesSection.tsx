import Link from "next/link";
import { ArrowRight } from "lucide-react";

const aiHighlights = [
  {
    emoji: "🤖",
    title: "AI Personal Tutor",
    desc: "24/7 intelligent tutor that answers any question instantly",
    metric: "98% Accuracy",
    color: "from-indigo-500 to-purple-600",
  },
  {
    emoji: "🗺️",
    title: "Learning Path AI",
    desc: "Generates personalized curriculum based on your goals",
    metric: "3x Faster",
    color: "from-blue-500 to-cyan-600",
  },
  {
    emoji: "📊",
    title: "Performance Prediction",
    desc: "AI predicts exam scores and identifies weak areas early",
    metric: "94% Accuracy",
    color: "from-purple-500 to-pink-600",
  },
  {
    emoji: "📅",
    title: "Smart Study Planner",
    desc: "Optimizes your schedule using cognitive science principles",
    metric: "40% Better Retention",
    color: "from-emerald-500 to-teal-600",
  },
];

export default function AIFeaturesSection() {
  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-indigo-900/50 text-indigo-400 rounded-full px-4 py-2 text-sm font-semibold mb-4">
            <span className="text-base">🤖</span>
            AI-Powered Intelligence
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white font-outfit mb-4">
            The Smartest Education Platform{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Ever Built</span>
          </h2>
          <p className="text-slate-300 text-lg font-medium max-w-2xl mx-auto">
            Our AI doesn&apos;t just teach—it understands, adapts, predicts, and guides every learner to their full potential.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {aiHighlights.map((item) => (
            <div key={item.title} className="group glass-dark rounded-2xl p-6 card-hover cursor-pointer border border-white/5 hover:border-indigo-500/30 transition-all">
              <div className="text-4xl mb-4">{item.emoji}</div>
              <h3 className="text-white font-bold mb-2">{item.title}</h3>
              <p className="text-slate-300 text-sm font-medium leading-relaxed mb-4">{item.desc}</p>
              <div className={`inline-block bg-gradient-to-r ${item.color} text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg`}>
                {item.metric}
              </div>
            </div>
          ))}
        </div>

        {/* AI chat demo */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-3xl font-bold text-white font-outfit mb-4">
              Meet Your AI Tutor — Available 24/7
            </h3>
            <p className="text-slate-300 font-medium mb-6 leading-relaxed">
              Stuck on a concept at 3 AM? Your AI tutor never sleeps. Ask anything from basic algebra to advanced quantum physics — get instant, detailed explanations tailored to your learning level.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "Explains concepts in multiple ways until you understand",
                "Generates custom practice problems",
                "Provides step-by-step solutions",
                "Remembers your progress and adapts",
              ].map((point) => (
                <li key={point} className="flex items-center gap-3 text-slate-300 text-sm">
                  <span className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs flex-shrink-0">✓</span>
                  {point}
                </li>
              ))}
            </ul>
            <Link href="/ai-features" className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity">
              Explore All AI Features <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* AI Chat Interface Preview */}
          <div className="glass-dark rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/10">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-sm">🤖</div>
              <div>
                <div className="text-white font-bold text-sm">ARIA — AI Tutor</div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                  <span className="text-green-400 text-xs font-semibold">Online • Always available</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-end">
                <div className="bg-indigo-600 text-white text-sm px-4 py-3 rounded-2xl rounded-tr-sm max-w-[80%]">
                  Can you explain the concept of neural networks in simple terms?
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xs flex-shrink-0">🤖</div>
                <div className="bg-slate-800/80 text-slate-200 text-sm px-4 py-3 rounded-2xl rounded-tl-sm max-w-[80%] leading-relaxed">
                  Absolutely! Think of a neural network like a simplified version of your brain...
                  <br /><br />
                  🧠 <strong>Neurons</strong> → Individual computational units
                  <br />
                  🔗 <strong>Connections</strong> → Weighted pathways between neurons
                  <br />
                  📚 <strong>Learning</strong> → Adjusting weights based on feedback
                </div>
              </div>
              <div className="flex justify-end">
                <div className="bg-indigo-600 text-white text-sm px-4 py-3 rounded-2xl rounded-tr-sm max-w-[80%]">
                  Can you give me a practice problem?
                </div>
              </div>
              <div className="flex items-center gap-2 text-slate-300 text-xs font-medium">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" />
                  <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
                  <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }} />
                </div>
                ARIA is typing...
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-white/10 flex gap-2">
              <input
                type="text"
                placeholder="Ask anything..."
                className="flex-1 bg-slate-800/50 text-white text-sm px-4 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-indigo-500 placeholder-slate-500"
                readOnly
              />
              <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold">
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
