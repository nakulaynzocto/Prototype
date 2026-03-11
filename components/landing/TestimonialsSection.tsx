import { Star } from "lucide-react";
import { testimonials } from "@/lib/mockData";

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 rounded-full px-4 py-2 text-sm font-semibold mb-4">
            ⭐ Testimonials
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white font-outfit mb-4">
            Loved by Millions of{" "}
            <span className="gradient-text">Learners Worldwide</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            Join 2.4M+ learners who transformed their education and careers with IVNAAS.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              className="bg-white dark:bg-slate-800 rounded-2xl p-6 card-hover border border-slate-100 dark:border-slate-700"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-5 italic">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Course tag */}
              <div className="inline-block bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-medium px-2.5 py-1 rounded-full mb-4">
                {t.course}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-100"
                />
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white text-sm">{t.name}</div>
                  <div className="text-slate-400 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Scrolling logos */}
        <div className="mt-16 pt-12 border-t border-slate-200 dark:border-slate-700">
          <p className="text-center text-sm text-slate-400 mb-8">Trusted by learners from leading organizations</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-40">
            {["Google", "Microsoft", "Meta", "Amazon", "Apple", "MIT", "Stanford", "Harvard"].map((company) => (
              <div key={company} className="text-xl font-black text-slate-600 dark:text-slate-400 tracking-tight">
                {company}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
