import Link from "next/link";
import { Star, Users, Clock, ArrowRight } from "lucide-react";
import { courses } from "@/lib/mockData";

export default function CoursesPreview() {
  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 rounded-full px-4 py-2 text-sm font-semibold mb-4">
              📚 Top Courses
            </div>
            <h2 className="text-4xl font-black text-slate-900 dark:text-white font-outfit">
              Most Popular <span className="gradient-text">Courses</span>
            </h2>
          </div>
          <Link href="/courses" className="flex items-center gap-2 text-indigo-600 font-semibold hover:gap-3 transition-all">
            View All Courses <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.slice(0, 3).map((course, i) => (
            <div
              key={course.id}
              className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden card-hover border border-slate-100 dark:border-slate-700 group cursor-pointer"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Thumbnail */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <span className={`absolute top-3 left-3 ${course.badgeColor} text-white text-xs font-bold px-2.5 py-1 rounded-full`}>
                  {course.badge}
                </span>
                <span className="absolute top-3 right-3 bg-black/40 text-white text-xs font-medium px-2.5 py-1 rounded-full">
                  {course.category}
                </span>
              </div>

              <div className="p-5">
                <h3 className="font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 leading-snug group-hover:text-indigo-600 transition-colors">
                  {course.title}
                </h3>
                <p className="text-slate-500 text-sm mb-3">{course.instructor}</p>

                <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
                  <span className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{course.rating}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    {course.students.toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {course.duration}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-black text-indigo-600">${course.price}</span>
                    <span className="text-sm text-slate-400 line-through">${course.originalPrice}</span>
                  </div>
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    course.level === "Beginner" ? "bg-green-100 text-green-700" :
                    course.level === "Intermediate" ? "bg-yellow-100 text-yellow-700" :
                    "bg-red-100 text-red-700"
                  }`}>
                    {course.level}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
