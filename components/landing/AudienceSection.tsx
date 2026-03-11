import Link from "next/link";
import { ArrowRight } from "lucide-react";

const audiences = [
  {
    role: "Students",
    emoji: "🎓",
    color: "from-indigo-600 to-purple-600",
    bg: "from-indigo-50 to-purple-50",
    borderColor: "border-indigo-200",
    href: "/dashboard/student",
    features: [
      "AI-personalized learning paths",
      "24/7 AI tutor assistance",
      "Live & recorded classes",
      "Interactive assignments & exams",
      "Gamification & achievements",
      "Career guidance & placement",
    ],
    cta: "Start Learning",
  },
  {
    role: "Teachers",
    emoji: "👨‍🏫",
    color: "from-emerald-600 to-teal-600",
    bg: "from-emerald-50 to-teal-50",
    borderColor: "border-emerald-200",
    href: "/dashboard/teacher",
    features: [
      "AI lesson planner & generator",
      "Course creation studio",
      "Student analytics dashboard",
      "Revenue & earnings tracking",
      "Live classroom tools",
      "Assignment & exam builder",
    ],
    cta: "Start Teaching",
  },
  {
    role: "Parents",
    emoji: "👨‍👩‍👧",
    color: "from-orange-600 to-amber-600",
    bg: "from-orange-50 to-amber-50",
    borderColor: "border-orange-200",
    href: "/dashboard/parent",
    features: [
      "Real-time progress monitoring",
      "Attendance & behavior tracking",
      "Direct teacher communication",
      "Weekly performance reports",
      "AI insights on child&apos;s learning",
      "Safety & content controls",
    ],
    cta: "Monitor Progress",
  },
  {
    role: "Institutions",
    emoji: "🏫",
    color: "from-rose-600 to-pink-600",
    bg: "from-rose-50 to-pink-50",
    borderColor: "border-rose-200",
    href: "/dashboard/admin",
    features: [
      "Complete LMS platform",
      "White-label branding",
      "Multi-department management",
      "Institutional analytics",
      "Scholarship systems",
      "Global accreditation support",
    ],
    cta: "Partner With Us",
  },
];

export default function AudienceSection() {
  return (
    <section className="py-24 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 rounded-full px-4 py-2 text-sm font-semibold mb-4">
            🌍 For Everyone
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white font-outfit mb-4">
            Built for Every{" "}
            <span className="gradient-text">Stakeholder in Education</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            Whether you&apos;re learning, teaching, parenting, or managing — IVNAAS has a dedicated, powerful experience for you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {audiences.map((audience, i) => (
            <div
              key={audience.role}
              className={`group rounded-2xl border ${audience.borderColor} bg-gradient-to-br ${audience.bg} p-6 card-hover`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${audience.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                <span className="text-2xl">{audience.emoji}</span>
              </div>
              <h3 className={`text-xl font-bold mb-4 bg-gradient-to-r ${audience.color} bg-clip-text text-transparent`}>
                For {audience.role}
              </h3>
              <ul className="space-y-2.5 mb-6">
                {audience.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <span className={`w-4 h-4 rounded-full bg-gradient-to-br ${audience.color} text-white flex items-center justify-center text-xs flex-shrink-0 mt-0.5`}>✓</span>
                    <span dangerouslySetInnerHTML={{ __html: feature }} />
                  </li>
                ))}
              </ul>
              <Link
                href={audience.href}
                className={`flex items-center gap-2 bg-gradient-to-r ${audience.color} text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:opacity-90 transition-opacity group-hover:gap-3`}
              >
                {audience.cta} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
