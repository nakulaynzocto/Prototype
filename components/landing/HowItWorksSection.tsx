const steps = [
  {
    step: "01",
    title: "Create Your Account",
    description: "Sign up in 30 seconds. Tell us your learning goals and academic level.",
    icon: "👤",
    color: "from-indigo-600 to-purple-600",
  },
  {
    step: "02",
    title: "AI Builds Your Path",
    description: "Our AI analyzes your goals and creates a personalized curriculum with milestones.",
    icon: "🤖",
    color: "from-purple-600 to-pink-600",
  },
  {
    step: "03",
    title: "Learn Interactively",
    description: "Attend live classes, watch recordings, use AI tutor, and complete assignments.",
    icon: "📚",
    color: "from-blue-600 to-cyan-600",
  },
  {
    step: "04",
    title: "Get Certified",
    description: "Pass exams with AI proctoring and earn blockchain-verified certificates.",
    icon: "🏆",
    color: "from-emerald-600 to-teal-600",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 rounded-full px-4 py-2 text-sm font-semibold mb-4">
            ⚡ Simple Process
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white font-outfit mb-4">
            How IVNAAS <span className="gradient-text">Works</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-300 font-medium text-lg max-w-2xl mx-auto">
            From sign-up to certification in 4 simple steps. Our AI handles the complexity so you can focus on learning.
          </p>
        </div>

        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-16 left-[calc(12.5%+2rem)] right-[calc(12.5%+2rem)] h-0.5 bg-gradient-to-r from-indigo-600 via-purple-500 via-blue-500 to-emerald-500" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={step.step} className="relative text-center group" style={{ animationDelay: `${i * 0.1}s` }}>
                {/* Step number circle */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform relative z-10`}>
                  <span className="text-2xl">{step.icon}</span>
                </div>

                {/* Step number */}
                <div className={`absolute top-0 right-[calc(50%-2rem)] -translate-x-2 -translate-y-1 text-xs font-bold bg-gradient-to-r ${step.color} bg-clip-text text-transparent`}>
                  {step.step}
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">{step.title}</h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm font-medium leading-relaxed max-w-xs mx-auto">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
