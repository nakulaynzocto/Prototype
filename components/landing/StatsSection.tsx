const stats = [
  { value: "2.4M+", label: "Active Learners", change: "+24% this year" },
  { value: "$2.1B", label: "Student Savings", change: "vs traditional education" },
  { value: "50K+", label: "Expert Instructors", change: "from 195 countries" },
  { value: "4.9★", label: "Average Rating", change: "from 1.2M reviews" },
  { value: "92%", label: "Career Improvement", change: "reported by graduates" },
  { value: "320+", label: "Partner Institutions", change: "globally recognized" },
];

export default function StatsSection() {
  return (
    <section className="py-12 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="group"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="text-3xl font-black text-white font-outfit mb-1 group-hover:scale-110 transition-transform">
                {stat.value}
              </div>
              <div className="text-white font-semibold text-sm mb-0.5">{stat.label}</div>
              <div className="text-indigo-200 text-xs">{stat.change}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
