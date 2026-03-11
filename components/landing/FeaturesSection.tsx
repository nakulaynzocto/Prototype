import Image from "next/image";
import {
  Brain, Globe2, Video, BarChart3, Shield, Trophy, Smartphone, Zap
} from "lucide-react";

const features = [
  { icon: Brain, title: "AI-Powered Learning", description: "Personalized AI tutors that adapt to your unique learning style and pace in real-time.", color: "from-indigo-500 to-purple-600", bg: "bg-indigo-500/10", iconColor: "text-indigo-400", border: "border-indigo-500/20" },
  { icon: Globe2, title: "Global Classroom", description: "Connect with learners and educators from 195 countries through live interactive sessions.", color: "from-blue-500 to-cyan-600", bg: "bg-blue-500/10", iconColor: "text-blue-400", border: "border-blue-500/20" },
  { icon: Video, title: "Live & Recorded Classes", description: "Attend live sessions with interactive whiteboards or access thousands of HD lectures.", color: "from-purple-500 to-pink-600", bg: "bg-purple-500/10", iconColor: "text-purple-400", border: "border-purple-500/20" },
  { icon: BarChart3, title: "Advanced Analytics", description: "Deep learning analytics with AI performance predictions and personalized feedback.", color: "from-emerald-500 to-teal-600", bg: "bg-emerald-500/10", iconColor: "text-emerald-400", border: "border-emerald-500/20" },
  { icon: Shield, title: "Secure Examinations", description: "AI-powered proctoring with facial recognition and behavior analysis for fair tests.", color: "from-orange-500 to-red-600", bg: "bg-orange-500/10", iconColor: "text-orange-400", border: "border-orange-500/20" },
  { icon: Trophy, title: "Gamification Engine", description: "Leaderboards, badges, XP points, and daily challenges to keep learners motivated.", color: "from-yellow-500 to-amber-600", bg: "bg-yellow-500/10", iconColor: "text-yellow-400", border: "border-yellow-500/20" },
  { icon: Smartphone, title: "Mobile-First Design", description: "Full platform experience on any device — phones, tablets, laptops — anywhere.", color: "from-rose-500 to-pink-600", bg: "bg-rose-500/10", iconColor: "text-rose-400", border: "border-rose-500/20" },
  { icon: Zap, title: "Instant Certifications", description: "Blockchain-verified digital certificates recognized by 320+ global institutions.", color: "from-teal-500 to-green-600", bg: "bg-teal-500/10", iconColor: "text-teal-400", border: "border-teal-500/20" },
];

export default function FeaturesSection() {
  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header with AI Brain Image */}
        <div className="flex flex-col lg:flex-row items-center gap-12 mb-20">
          <div className="lg:w-1/2 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 rounded-full px-4 py-2 text-sm font-semibold mb-4">
              <Zap className="w-4 h-4" />
              Platform Features
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white font-outfit mb-5 leading-tight">
              Everything You Need to{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Succeed in Learning
              </span>
            </h2>
            <p className="text-lg font-medium text-slate-300 leading-relaxed">
              IVNAAS brings together the most powerful educational tools, all enhanced with cutting-edge AI to maximize your learning outcomes. From personalized paths to instant certifications.
            </p>

            <div className="flex flex-wrap gap-3 mt-6">
              {["AI Tutoring", "Live Classes", "Gamification", "Analytics", "Certificates"].map(tag => (
                <span key={tag} className="bg-slate-800 border border-slate-700 text-slate-200 text-sm px-4 py-1.5 rounded-full font-semibold hover:border-indigo-500/50 hover:text-indigo-300 transition-colors cursor-default">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* AI Brain Image */}
          <div className="lg:w-1/2 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 rounded-3xl blur-2xl scale-110" />
              <Image
                src="/images/ai-brain.png"
                alt="AI-Powered Education Brain"
                width={480}
                height={480}
                className="relative rounded-3xl shadow-2xl shadow-indigo-500/20 border border-white/5 object-cover"
              />
            </div>
          </div>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`group p-6 rounded-2xl border ${feature.border} ${feature.bg} hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer backdrop-blur-sm`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} bg-opacity-20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-white mb-2 text-base">{feature.title}</h3>
                <p className="text-sm font-medium text-slate-300 leading-relaxed">{feature.description}</p>
                <div className={`mt-4 h-0.5 bg-gradient-to-r ${feature.color} rounded-full opacity-0 group-hover:opacity-100 transition-opacity`} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
