import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 relative overflow-hidden">
      {/* Decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-64 h-64 bg-indigo-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white rounded-full px-4 py-2 text-sm font-medium mb-6">
          <Sparkles className="w-4 h-4 text-yellow-400" />
          Start Your AI Learning Journey Today
        </div>

        <h2 className="text-4xl md:text-6xl font-black text-white font-outfit mb-6 leading-tight">
          Ready to Unlock Your{" "}
          <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Full Learning Potential?
          </span>
        </h2>

        <p className="text-slate-300 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
          Join 2.4 million learners already using IVNAAS to achieve their educational and career goals.
          Start free, no credit card required.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Link
            href="/dashboard/student"
            className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold px-10 py-4 rounded-xl shadow-lg shadow-indigo-500/30 transition-all hover:-translate-y-1 text-base"
          >
            Get Started — It&apos;s Free <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="/courses"
            className="flex items-center gap-2 glass text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/15 transition-all text-base"
          >
            Browse Courses
          </Link>
        </div>

        {/* Social proof */}
        <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-slate-400">
          {[
            "✅ No credit card required",
            "✅ Free tier available",
            "✅ Cancel anytime",
            "✅ GDPR compliant",
          ].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
