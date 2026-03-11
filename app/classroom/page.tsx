"use client";
import { useState } from "react";
import {
  Mic, MicOff, Video, VideoOff, Monitor, MessageCircle,
  Users, Hand, MoreHorizontal, PhoneOff,
  Circle, Wifi, Settings, Grid, Maximize2
} from "lucide-react";

const participants = [
  { id: 1, name: "Dr. Sarah Chen", role: "Teacher", avatar: "SC", active: true, speaking: true },
  { id: 2, name: "Aarav Singh", role: "Student", avatar: "AS", active: true, speaking: false },
  { id: 3, name: "Maya Patel", role: "Student", avatar: "MP", active: true, speaking: false },
  { id: 4, name: "Liam Johnson", role: "Student", avatar: "LJ", active: false, speaking: false },
  { id: 5, name: "Sofia Garcia", role: "Student", avatar: "SG", active: true, speaking: false },
  { id: 6, name: "Noah Kim", role: "Student", avatar: "NK", active: false, speaking: false },
];

const chatMessages = [
  { id: 1, user: "Maya Patel", msg: "Can you explain the backpropagation part again?", time: "09:15", avatar: "MP" },
  { id: 2, user: "Dr. Sarah Chen", msg: "Sure! I'll draw it on the whiteboard.", time: "09:16", avatar: "SC", isTeacher: true },
  { id: 3, user: "Aarav Singh", msg: "Great explanation! Now it makes sense.", time: "09:18", avatar: "AS" },
  { id: 4, user: "Liam Johnson", msg: "What about the learning rate?", time: "09:20", avatar: "LJ" },
  { id: 5, user: "Dr. Sarah Chen", msg: "The learning rate controls step size in gradient descent.", time: "09:21", avatar: "SC", isTeacher: true },
];

export default function ClassroomPage() {
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [chatOpen, setChatOpen] = useState(true);
  const [participantsOpen, setParticipantsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <div className="bg-slate-900 border-b border-slate-800 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            <span className="text-red-400 text-xs font-semibold">● LIVE</span>
          </div>
          <div>
            <h1 className="text-white font-bold text-sm">Advanced Machine Learning — Week 6: Neural Networks</h1>
            <p className="text-slate-400 text-xs">Dr. Sarah Chen · 24 participants · Started 32 min ago</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-emerald-400 text-xs">
            <Wifi className="w-3.5 h-3.5" /> HD · 1080p
          </div>
          <button className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg">
            <Settings className="w-4 h-4" />
          </button>
          <button className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg">
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 flex flex-col p-4 gap-4">
          {/* Primary video */}
          <div className="flex-1 bg-slate-900 rounded-2xl overflow-hidden relative min-h-0">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-indigo-950 flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-4xl font-black mx-auto mb-4">SC</div>
                <div className="text-white text-lg font-semibold">Dr. Sarah Chen</div>
                <div className="text-slate-400 text-sm">Host · Teaching</div>
              </div>
            </div>
            <div className="absolute top-4 left-4 flex items-center gap-2 bg-indigo-600/90 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
              Interactive Whiteboard Active
            </div>
            <div className="absolute bottom-16 left-4 right-4 bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-white text-xs font-semibold">📐 Whiteboard</span>
                <div className="flex gap-1">
                  {["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#ffffff"].map((c) => (
                    <div key={c} className="w-4 h-4 rounded-full border-2 border-white/30 cursor-pointer" style={{ backgroundColor: c }} />
                  ))}
                </div>
              </div>
              <div className="h-24 bg-white/5 rounded-lg flex items-center justify-center text-slate-400 text-sm border border-dashed border-white/10">
                🎨 Interactive Whiteboard — Neural Network Diagram
              </div>
            </div>
            <div className="absolute top-4 right-4 flex items-center gap-2 bg-slate-800/80 text-white text-xs px-3 py-1.5 rounded-full backdrop-blur-sm">
              <Circle className="w-3 h-3 text-red-500 fill-red-500" />
              Recording
            </div>
          </div>

          {/* Participant tiles */}
          <div className="h-24 flex gap-3 overflow-x-auto pb-1">
            {participants.slice(1).map((p) => (
              <div key={p.id} className={`h-full aspect-video bg-slate-800 rounded-xl flex-shrink-0 flex items-center justify-center relative overflow-hidden border-2 ${p.speaking ? "border-indigo-500" : "border-transparent"}`}>
                <div className={`w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold ${!p.active ? "opacity-40" : ""}`}>
                  {p.avatar}
                </div>
                <div className="absolute bottom-1 left-1 right-1">
                  <div className="text-white text-[10px] font-semibold truncate bg-black/50 px-1 rounded">{p.name.split(" ")[0]}</div>
                </div>
                {!p.active && <div className="absolute top-1 right-1 w-4 h-4 bg-slate-700 rounded-full flex items-center justify-center"><VideoOff className="w-2.5 h-2.5 text-slate-400" /></div>}
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-3">
            <button onClick={() => setMicOn(!micOn)} className={`p-3.5 rounded-2xl transition-all ${micOn ? "bg-slate-700 text-white hover:bg-slate-600" : "bg-red-600 text-white"}`}>
              {micOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
            </button>
            <button onClick={() => setCamOn(!camOn)} className={`p-3.5 rounded-2xl transition-all ${camOn ? "bg-slate-700 text-white hover:bg-slate-600" : "bg-red-600 text-white"}`}>
              {camOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
            </button>
            <button className="p-3.5 rounded-2xl bg-slate-700 text-white hover:bg-slate-600 transition-all"><Monitor className="w-5 h-5" /></button>
            <button className="p-3.5 rounded-2xl bg-slate-700 text-white hover:bg-slate-600 transition-all"><Hand className="w-5 h-5" /></button>
            <button className="p-3.5 rounded-2xl bg-slate-700 text-white hover:bg-slate-600 transition-all"><Grid className="w-5 h-5" /></button>
            <button onClick={() => { setChatOpen(!chatOpen); setParticipantsOpen(false); }} className={`p-3.5 rounded-2xl transition-all ${chatOpen ? "bg-indigo-600 text-white" : "bg-slate-700 text-white hover:bg-slate-600"}`}>
              <MessageCircle className="w-5 h-5" />
            </button>
            <button onClick={() => { setParticipantsOpen(!participantsOpen); setChatOpen(false); }} className={`p-3.5 rounded-2xl transition-all ${participantsOpen ? "bg-indigo-600 text-white" : "bg-slate-700 text-white hover:bg-slate-600"}`}>
              <Users className="w-5 h-5" />
            </button>
            <button className="p-3.5 rounded-2xl bg-slate-700 text-white hover:bg-slate-600 transition-all"><MoreHorizontal className="w-5 h-5" /></button>
            <div className="w-px h-8 bg-slate-700" />
            <button className="p-3.5 rounded-2xl bg-red-600 text-white hover:bg-red-700 transition-all"><PhoneOff className="w-5 h-5" /></button>
          </div>
        </div>

        {/* Side panel */}
        {(chatOpen || participantsOpen) && (
          <div className="w-80 bg-slate-900 border-l border-slate-800 flex flex-col">
            <div className="flex border-b border-slate-800">
              <button onClick={() => { setChatOpen(true); setParticipantsOpen(false); }} className={`flex-1 py-3 text-sm font-semibold ${chatOpen ? "text-white border-b-2 border-indigo-500" : "text-slate-400"}`}>Chat</button>
              <button onClick={() => { setParticipantsOpen(true); setChatOpen(false); }} className={`flex-1 py-3 text-sm font-semibold ${participantsOpen ? "text-white border-b-2 border-indigo-500" : "text-slate-400"}`}>Participants ({participants.length})</button>
            </div>

            {chatOpen && (
              <>
                <div className="flex-1 p-4 space-y-4 overflow-y-auto">
                  {chatMessages.map((msg) => (
                    <div key={msg.id} className="flex gap-2.5">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 ${msg.isTeacher ? "bg-indigo-600" : "bg-slate-600"}`}>{msg.avatar}</div>
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className={`text-xs font-semibold ${msg.isTeacher ? "text-indigo-400" : "text-slate-300"}`}>{msg.user}</span>
                          <span className="text-slate-500 text-[10px]">{msg.time}</span>
                        </div>
                        <p className="text-slate-300 text-sm mt-0.5 leading-relaxed">{msg.msg}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-4 border-t border-slate-800">
                  <div className="flex gap-2">
                    <input type="text" placeholder="Type a message..." className="flex-1 bg-slate-800 text-white text-sm px-3 py-2.5 rounded-xl border border-slate-700 focus:outline-none focus:border-indigo-500 placeholder-slate-500" />
                    <button className="bg-indigo-600 text-white px-3.5 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700">Send</button>
                  </div>
                </div>
              </>
            )}

            {participantsOpen && (
              <div className="flex-1 p-4 space-y-2 overflow-y-auto">
                {participants.map((p) => (
                  <div key={p.id} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-800">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-white text-xs font-bold ${p.role === "Teacher" ? "bg-gradient-to-br from-indigo-500 to-purple-600" : "bg-slate-700"}`}>{p.avatar}</div>
                    <div className="flex-1">
                      <div className={`text-sm font-semibold flex items-center gap-1 ${p.active ? "text-white" : "text-slate-500"}`}>
                        {p.name}
                        {p.speaking && <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />}
                      </div>
                      <div className={`text-xs ${p.role === "Teacher" ? "text-indigo-400" : "text-slate-400"}`}>{p.role}</div>
                    </div>
                  </div>
                ))}
                <div className="mt-4 bg-slate-800 rounded-xl p-4">
                  <div className="text-white text-sm font-semibold mb-3">📊 Live Poll</div>
                  <p className="text-slate-300 text-sm mb-3">Do you understand backpropagation?</p>
                  {[{ label: "Yes, completely!", percent: 62 }, { label: "Somewhat", percent: 28 }, { label: "Need more help", percent: 10 }].map((opt) => (
                    <div key={opt.label} className="mb-2">
                      <div className="flex justify-between text-xs text-slate-400 mb-1"><span>{opt.label}</span><span>{opt.percent}%</span></div>
                      <div className="h-1.5 bg-slate-700 rounded-full"><div className="h-full bg-indigo-500 rounded-full" style={{ width: `${opt.percent}%` }} /></div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
