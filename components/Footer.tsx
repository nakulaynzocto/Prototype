"use client";
import Link from "next/link";
import { GraduationCap, Twitter, Linkedin, Youtube, Facebook, Instagram, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold font-outfit gradient-text">IVNAAS</span>
            </Link>
            <p className="text-sm text-slate-300 font-medium leading-relaxed mb-5 max-w-xs">
              Intelligent Virtual Network for Advanced Academic Systems. Empowering global education with AI-powered learning experiences.
            </p>
            <div className="flex items-center gap-3 mb-5">
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-indigo-600 flex items-center justify-center transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-red-600 flex items-center justify-center transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-blue-800 flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-pink-600 flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
            <div className="space-y-2 text-sm text-slate-300 font-medium">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-indigo-400" />
                <span>support@ivnaas.edu</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-indigo-400" />
                <span>+1 (800) IVNAAS-1</span>
              </div>
            </div>
          </div>

          {/* Links columns */}
          {[
            {
              title: "Platform",
              links: ["AI Features", "Course Marketplace", "Digital Classroom", "Examinations", "Gamification", "Mobile App"],
            },
            {
              title: "Dashboards",
              links: ["Student Portal", "Teacher Portal", "Parent Portal", "Admin Panel", "Institution Hub"],
            },
            {
              title: "Company",
              links: ["About IVNAAS", "Careers", "Blog", "Press Kit", "Partners", "Contact Us"],
            },
          ].map((col) => (
            <div key={col.title}>
              <h3 className="text-white font-semibold mb-4 text-sm">{col.title}</h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-slate-300 font-medium hover:text-indigo-400 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © 2025 IVNAAS. All rights reserved. Built for a smarter future.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR"].map((item) => (
              <a key={item} href="#" className="text-xs text-slate-500 hover:text-indigo-400 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
