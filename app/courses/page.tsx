"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Search, Filter, Star, Users, Clock, BookOpen, ChevronDown, Grid, List } from "lucide-react";
import { courses } from "@/lib/mockData";

const categories = ["All", "AI & Data Science", "Web Development", "Design", "Marketing", "Blockchain", "Computer Science"];
const levels = ["All Levels", "Beginner", "Intermediate", "Advanced"];

export default function CoursesPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeLevel, setActiveLevel] = useState("All Levels");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filtered = courses.filter((c) => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.instructor.toLowerCase().includes(search.toLowerCase());
    const matchCategory = activeCategory === "All" || c.category === activeCategory;
    const matchLevel = activeLevel === "All Levels" || c.level === activeLevel;
    return matchSearch && matchCategory && matchLevel;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Hero */}
      <section className="pt-24 pb-10 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-white font-outfit mb-4">Explore 50,000+ Courses</h1>
          <p className="text-indigo-200 text-lg mb-8">Learn anything, from anyone, from anywhere</p>
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search for courses, skills, instructors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white text-slate-800 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-white shadow-xl"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-indigo-600 text-white px-5 py-2 rounded-lg text-sm font-semibold">
              Search
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters + Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${activeCategory === cat ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200" : "bg-white text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 border border-slate-200"}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {/* Level filter */}
            <div className="relative">
              <select
                value={activeLevel}
                onChange={(e) => setActiveLevel(e.target.value)}
                className="appearance-none bg-white border border-slate-200 text-slate-600 text-sm px-4 py-2 pr-8 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-300"
              >
                {levels.map((l) => <option key={l}>{l}</option>)}
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>

            {/* Sort */}
            <div className="relative">
              <select className="appearance-none bg-white border border-slate-200 text-slate-600 text-sm px-4 py-2 pr-8 rounded-xl focus:outline-none">
                <option>Most Popular</option>
                <option>Highest Rated</option>
                <option>Newest</option>
                <option>Price: Low to High</option>
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>

            {/* View toggle */}
            <div className="flex bg-white border border-slate-200 rounded-xl overflow-hidden">
              <button onClick={() => setViewMode("grid")} className={`p-2 ${viewMode === "grid" ? "bg-indigo-600 text-white" : "text-slate-400"}`}>
                <Grid className="w-4 h-4" />
              </button>
              <button onClick={() => setViewMode("list")} className={`p-2 ${viewMode === "list" ? "bg-indigo-600 text-white" : "text-slate-400"}`}>
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-slate-500">Showing <strong>{filtered.length}</strong> courses</p>
        </div>

        {/* Course grid */}
        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((course) => (
              <div key={course.id} className="bg-white rounded-2xl overflow-hidden card-hover border border-slate-100 group cursor-pointer">
                <div className="relative h-44 overflow-hidden">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <span className={`absolute top-3 left-3 ${course.badgeColor} text-white text-xs font-bold px-2.5 py-1 rounded-full`}>{course.badge}</span>
                  <span className="absolute top-3 right-3 bg-black/40 text-white text-xs font-medium px-2.5 py-1 rounded-full">{course.category}</span>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-slate-900 mb-2 line-clamp-2 leading-snug group-hover:text-indigo-600 transition-colors">{course.title}</h3>
                  <p className="text-slate-500 text-sm mb-3">{course.instructor}</p>
                  <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
                    <span className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                      <strong className="text-slate-800">{course.rating}</strong>
                    </span>
                    <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{course.students.toLocaleString()}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{course.duration}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-black text-indigo-600">${course.price}</span>
                      <span className="text-sm text-slate-400 line-through">${course.originalPrice}</span>
                    </div>
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${course.level === "Beginner" ? "bg-green-100 text-green-700" : course.level === "Intermediate" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-700"}`}>
                      {course.level}
                    </span>
                  </div>
                  <button className="mt-4 w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-semibold py-2.5 rounded-xl hover:opacity-90 transition-opacity">
                    Enroll Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((course) => (
              <div key={course.id} className="bg-white rounded-2xl p-5 flex gap-5 card-hover border border-slate-100 group cursor-pointer">
                <img src={course.image} alt={course.title} className="w-40 h-28 rounded-xl object-cover flex-shrink-0 group-hover:scale-105 transition-transform" />
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className={`text-xs font-semibold ${course.badgeColor} text-white px-2 py-0.5 rounded-full`}>{course.badge}</span>
                      <h3 className="font-bold text-slate-900 mt-1.5 group-hover:text-indigo-600 transition-colors">{course.title}</h3>
                      <p className="text-slate-500 text-sm mt-0.5">{course.instructor}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-xl font-black text-indigo-600">${course.price}</div>
                      <div className="text-sm text-slate-400 line-through">${course.originalPrice}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-slate-500 mt-3">
                    <span className="flex items-center gap-1"><Star className="w-3 h-3 text-yellow-400 fill-yellow-400" /><strong>{course.rating}</strong></span>
                    <span className="flex items-center gap-1"><Users className="w-3 h-3" />{course.students.toLocaleString()}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{course.duration}</span>
                    <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" />{course.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
