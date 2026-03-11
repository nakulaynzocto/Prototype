import Link from "next/link";
import { Check } from "lucide-react";
import { pricingPlans } from "@/lib/mockData";

export default function PricingSection() {
  return (
    <section id="pricing" className="py-24 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 rounded-full px-4 py-2 text-sm font-semibold mb-4">
            💰 Pricing
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white font-outfit mb-4">
            Simple, Transparent{" "}
            <span className="gradient-text">Pricing</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 font-medium text-lg max-w-2xl mx-auto">
            Start free, upgrade when you need more. No hidden fees, no credit card required.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingPlans.map((plan, i) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 ${
                plan.popular
                  ? "bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-2xl shadow-indigo-500/30 scale-105"
                  : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              } card-hover`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-yellow-400 to-orange-400 text-slate-900 text-xs font-bold px-4 py-1.5 rounded-full">
                  Most Popular
                </div>
              )}

              <h3 className={`text-xl font-bold mb-2 ${plan.popular ? "text-white" : "text-slate-900 dark:text-white"}`}>
                {plan.name}
              </h3>

              <div className="mb-6">
                <span className={`text-5xl font-black font-outfit ${plan.popular ? "text-white" : "gradient-text"}`}>
                  {plan.price === 0 ? "Free" : `$${plan.price}`}
                </span>
                {plan.price > 0 && (
                  <span className={`text-sm ml-1 ${plan.popular ? "text-indigo-200" : "text-slate-400"}`}>/{plan.period}</span>
                )}
                {plan.price === 0 && (
                  <span className={`text-sm ml-1 ${plan.popular ? "text-indigo-200" : "text-slate-400"}`}>{plan.period}</span>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${plan.popular ? "bg-white/20" : "bg-indigo-50 dark:bg-indigo-900/30"}`}>
                      <Check className={`w-3 h-3 ${plan.popular ? "text-white" : "text-indigo-600"}`} />
                    </span>
                    <span className={`text-sm font-medium ${plan.popular ? "text-indigo-50" : "text-slate-700 dark:text-slate-200"}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href="/dashboard/student"
                className={`block text-center py-3 px-6 rounded-xl font-semibold text-sm transition-all ${
                  plan.popular
                    ? "bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg"
                    : "btn-primary"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        <p className="text-center text-slate-500 dark:text-slate-400 font-medium text-sm mt-8">
          All plans include a 14-day money-back guarantee. No questions asked.
        </p>
      </div>
    </section>
  );
}
