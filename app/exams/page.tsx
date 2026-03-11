"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Clock, ShieldCheck, Camera, AlertTriangle, CheckCircle, ChevronRight, Award, BookOpen } from "lucide-react";

const questions = [
  {
    id: 1,
    question: "In reinforcement learning, what does the 'reward signal' represent?",
    options: [
      "The feedback the agent receives after taking an action",
      "The total number of training episodes",
      "The learning rate of the neural network",
      "The amount of memory used during training",
    ],
    correct: 0,
  },
  {
    id: 2,
    question: "Which optimization algorithm uses adaptive learning rates for each parameter?",
    options: ["Stochastic Gradient Descent", "Adam Optimizer", "Batch Gradient Descent", "Newton's Method"],
    correct: 1,
  },
  {
    id: 3,
    question: "What is the purpose of dropout in neural networks?",
    options: ["Speed up computation", "Prevent overfitting", "Increase model accuracy", "Reduce dataset size"],
    correct: 1,
  },
];

export default function ExamsPage() {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [examMode, setExamMode] = useState<"landing" | "exam" | "review">("landing");
  const [currentQ, setCurrentQ] = useState(0);
  const [timeLeft] = useState(55 * 60 + 23); // seconds

  const formatTime = (s: number) => `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;

  if (examMode === "landing") {
    return (
      <div className="min-h-screen bg-slate-950">
        <Navbar />
        <section className="pt-32 pb-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-indigo-900/50 text-indigo-400 rounded-full px-4 py-2 text-sm font-semibold mb-5">
                📝 Examination System
              </div>
              <h1 className="text-5xl font-black text-white font-outfit mb-5">
                AI-Powered Secure{" "}
                <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Examinations</span>
              </h1>
              <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                Advanced AI proctoring with facial recognition and behavior analysis for tamper-proof online assessments.
              </p>
            </div>

            {/* Exam cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {[
                {
                  title: "Machine Learning Fundamentals",
                  subject: "Computer Science",
                  questions: 40,
                  duration: "90 min",
                  difficulty: "Advanced",
                  date: "March 15, 2025",
                  type: "MCQ + Descriptive",
                  status: "upcoming",
                },
                {
                  title: "Calculus & Linear Algebra",
                  subject: "Mathematics",
                  questions: 30,
                  duration: "60 min",
                  difficulty: "Intermediate",
                  date: "March 12, 2025",
                  type: "MCQ",
                  status: "available",
                },
              ].map((exam) => (
                <div key={exam.title} className="glass-dark rounded-2xl p-6 border border-white/10 card-hover">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className="text-xs font-semibold text-indigo-400 bg-indigo-900/50 px-2.5 py-1 rounded-full">{exam.subject}</span>
                      <h3 className="text-xl font-bold text-white mt-2">{exam.title}</h3>
                    </div>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${exam.status === "available" ? "bg-emerald-900/50 text-emerald-400" : "bg-amber-900/50 text-amber-400"}`}>
                      {exam.status === "available" ? "● Available" : "⏰ Upcoming"}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-5">
                    {[
                      { label: "Questions", value: exam.questions },
                      { label: "Duration", value: exam.duration },
                      { label: "Difficulty", value: exam.difficulty },
                      { label: "Format", value: exam.type },
                    ].map((detail) => (
                      <div key={detail.label} className="bg-white/5 rounded-xl p-3">
                        <div className="text-xs text-slate-400 mb-0.5">{detail.label}</div>
                        <div className="text-sm font-semibold text-white">{detail.value}</div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-slate-900/50 rounded-xl p-3 mb-5">
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" /> AI Proctoring Enabled
                      <span className="mx-1">·</span>
                      <Camera className="w-3.5 h-3.5 text-emerald-400" /> Facial Recognition Active
                    </div>
                    <div className="text-xs text-slate-400">Scheduled: {exam.date}</div>
                  </div>

                  <button
                    onClick={() => exam.status === "available" && setExamMode("exam")}
                    className={`w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${exam.status === "available" ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:opacity-90" : "bg-white/5 text-slate-400 cursor-not-allowed"}`}
                  >
                    {exam.status === "available" ? "Start Exam" : "Not Available Yet"}
                    {exam.status === "available" && <ChevronRight className="w-4 h-4" />}
                  </button>
                </div>
              ))}
            </div>

            {/* Security features */}
            <div className="glass-dark rounded-2xl p-6 border border-white/10">
              <h3 className="text-xl font-bold text-white mb-5 text-center">🔒 AI Security & Proctoring Features</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { icon: "👁️", title: "Face Recognition", desc: "Verifies student identity every 30 seconds" },
                  { icon: "🧠", title: "Behavior Analysis", desc: "Detects suspicious patterns in real-time" },
                  { icon: "📱", title: "Device Lockdown", desc: "Prevents tab switching and external apps" },
                  { icon: "🎯", title: "AI Detection", desc: "94% accuracy in detecting cheating attempts" },
                ].map((f) => (
                  <div key={f.title} className="bg-white/5 rounded-xl p-4 text-center">
                    <div className="text-3xl mb-3">{f.icon}</div>
                    <div className="text-white font-semibold text-sm mb-1">{f.title}</div>
                    <div className="text-slate-400 text-xs leading-relaxed">{f.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Exam header */}
      <div className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div>
          <h1 className="text-white font-bold text-sm">Machine Learning Fundamentals — Mid-Semester Exam</h1>
          <p className="text-slate-400 text-xs mt-0.5">Computer Science · Advanced Level · 40 Questions</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-slate-800 rounded-xl px-4 py-2">
            <Clock className="w-4 h-4 text-amber-400" />
            <span className="text-amber-400 font-bold text-lg font-mono">{formatTime(timeLeft)}</span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-400 text-xs">
            <ShieldCheck className="w-3.5 h-3.5" /> Secure Mode
          </div>
          <div className="flex items-center gap-1.5 text-indigo-400 text-xs">
            <Camera className="w-3.5 h-3.5" /> Proctored
          </div>
        </div>
      </div>

      {/* AI proctoring indicator */}
      <div className="bg-indigo-900/30 border-b border-indigo-800/30 px-6 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          AI Proctoring Active — Face detected and verified
        </div>
        <div className="text-xs text-slate-400">Question {currentQ + 1} of {questions.length}</div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Question navigator */}
          <div className="lg:col-span-1">
            <div className="glass-dark rounded-xl p-4 border border-white/10 sticky top-24">
              <h3 className="text-white text-sm font-semibold mb-3">Question Navigator</h3>
              <div className="grid grid-cols-4 gap-1.5">
                {Array.from({ length: 10 }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentQ(i < questions.length ? i : 0)}
                    className={`w-7 h-7 rounded-lg text-xs font-semibold transition-all ${
                      i === currentQ ? "bg-indigo-600 text-white"
                      : selectedAnswers[i] !== undefined ? "bg-emerald-600/30 text-emerald-400 border border-emerald-600/50"
                      : "bg-white/5 text-slate-400 hover:bg-white/10"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
              <div className="mt-4 space-y-2 text-xs">
                {[
                  { label: "Answered", count: Object.keys(selectedAnswers).length, color: "bg-emerald-500" },
                  { label: "Remaining", count: questions.length - Object.keys(selectedAnswers).length, color: "bg-slate-500" },
                ].map((s) => (
                  <div key={s.label} className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className={`w-2.5 h-2.5 rounded ${s.color}`} />
                      <span className="text-slate-400">{s.label}</span>
                    </div>
                    <span className="text-white font-semibold">{s.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Exam content */}
          <div className="lg:col-span-3">
            {currentQ < questions.length ? (
              <div className="glass-dark rounded-2xl p-7 border border-white/10">
                <div className="flex items-center gap-3 mb-6">
                  <span className="bg-indigo-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">Q {currentQ + 1}</span>
                  <span className="text-slate-400 text-xs">Multiple Choice</span>
                  <span className="ml-auto text-slate-400 text-xs">2 marks</span>
                </div>
                <h2 className="text-white text-lg font-semibold mb-6 leading-relaxed">{questions[currentQ].question}</h2>
                <div className="space-y-3">
                  {questions[currentQ].options.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedAnswers((prev) => ({ ...prev, [currentQ]: i }))}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all border ${
                        selectedAnswers[currentQ] === i
                          ? "border-indigo-500 bg-indigo-900/30 text-white"
                          : "border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:bg-white/8"
                      }`}
                    >
                      <span className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold flex-shrink-0 ${selectedAnswers[currentQ] === i ? "border-indigo-500 bg-indigo-500 text-white" : "border-slate-600 text-slate-400"}`}>
                        {String.fromCharCode(65 + i)}
                      </span>
                      {opt}
                    </button>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-8">
                  <button
                    onClick={() => setCurrentQ(Math.max(0, currentQ - 1))}
                    disabled={currentQ === 0}
                    className="px-5 py-2.5 rounded-xl border border-white/20 text-slate-400 text-sm disabled:opacity-40 hover:bg-white/5"
                  >
                    Previous
                  </button>
                  {currentQ < questions.length - 1 ? (
                    <button onClick={() => setCurrentQ(currentQ + 1)} className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 flex items-center gap-2">
                      Next <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button onClick={() => setExamMode("review")} className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 flex items-center gap-2">
                      Submit Exam <CheckCircle className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="glass-dark rounded-2xl p-8 text-center border border-white/10">
                <div className="text-6xl mb-4">🎉</div>
                <h2 className="text-2xl font-bold text-white mb-3">Exam Submitted!</h2>
                <p className="text-slate-400 mb-6">Your answers have been recorded securely. Results will be available in 24 hours.</p>
                <div className="inline-flex items-center gap-2 text-emerald-400 text-sm"><CheckCircle className="w-4 h-4" /> AI-verified submission</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
