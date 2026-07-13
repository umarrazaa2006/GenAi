import React, { useState } from 'react'
import { useInterview } from '../hooks/useInterview.js';
import { useParams } from 'react-router';


const severityColor = {
  high: { bg: "rgba(251,113,133,0.15)", border: "rgba(251,113,133,0.4)", text: "#fb7185" },
  medium: { bg: "rgba(251,191,36,0.12)", border: "rgba(251,191,36,0.35)", text: "#fbbf24" },
  low: { bg: "rgba(52,211,153,0.12)", border: "rgba(52,211,153,0.35)", text: "#34d399" }
}

// ── Sub-views ──────────────────────────────────────────────────────────────

const TechnicalView = ({ questions }) => {
  const [open, setOpen] = useState(null)
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold text-white mb-1">Technical Questions</h2>
      {questions.map((q, i) => (
        <div
          key={i}
          className="rounded-xl overflow-hidden"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
        >
          <button
            className="w-full text-left px-5 py-4 flex justify-between items-start gap-3"
            onClick={() => setOpen(open === i ? null : i)}
          >
            <span className="text-sm font-medium" style={{ color: "#e2e2f0" }}>{q.question}</span>
            <svg
              width="16" height="16" fill="none" stroke="#a0a0b8" strokeWidth="2" viewBox="0 0 24 24"
              className="flex-shrink-0 mt-0.5 transition-transform duration-200"
              style={{ transform: open === i ? "rotate(180deg)" : "rotate(0deg)" }}
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
          {open === i && (
            <div className="px-5 pb-5 flex flex-col gap-3">
              <div className="rounded-lg px-4 py-3" style={{ background: "rgba(251,113,133,0.08)", border: "1px solid rgba(251,113,133,0.2)" }}>
                <p className="text-xs font-semibold tracking-widest mb-1" style={{ color: "#fb7185" }}>INTENTION</p>
                <p className="text-sm" style={{ color: "#cbd5e1" }}>{q.intention}</p>
              </div>
              <div className="rounded-lg px-4 py-3" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <p className="text-xs font-semibold tracking-widest mb-1" style={{ color: "#a0a0b8" }}>IDEAL ANSWER</p>
                <p className="text-sm leading-relaxed" style={{ color: "#cbd5e1" }}>{q.answer}</p>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

const BehavioralView = ({ questions }) => {
  const [open, setOpen] = useState(null)
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold text-white mb-1">Behavioral Questions</h2>
      {questions.map((q, i) => (
        <div
          key={i}
          className="rounded-xl overflow-hidden"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
        >
          <button
            className="w-full text-left px-5 py-4 flex justify-between items-start gap-3"
            onClick={() => setOpen(open === i ? null : i)}
          >
            <span className="text-sm font-medium" style={{ color: "#e2e2f0" }}>{q.question}</span>
            <svg
              width="16" height="16" fill="none" stroke="#a0a0b8" strokeWidth="2" viewBox="0 0 24 24"
              className="flex-shrink-0 mt-0.5 transition-transform duration-200"
              style={{ transform: open === i ? "rotate(180deg)" : "rotate(0deg)" }}
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
          {open === i && (
            <div className="px-5 pb-5 flex flex-col gap-3">
              <div className="rounded-lg px-4 py-3" style={{ background: "rgba(251,113,133,0.08)", border: "1px solid rgba(251,113,133,0.2)" }}>
                <p className="text-xs font-semibold tracking-widest mb-1" style={{ color: "#fb7185" }}>INTENTION</p>
                <p className="text-sm" style={{ color: "#cbd5e1" }}>{q.intention}</p>
              </div>
              <div className="rounded-lg px-4 py-3" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <p className="text-xs font-semibold tracking-widest mb-1" style={{ color: "#a0a0b8" }}>IDEAL ANSWER</p>
                <p className="text-sm leading-relaxed" style={{ color: "#cbd5e1" }}>{q.answer}</p>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

const RoadMapView = ({ plan }) => (
  <div className="flex flex-col gap-4">
    <h2 className="text-lg font-semibold text-white mb-1">7-Day Preparation Road Map</h2>
    {plan.map((p) => (
      <div
        key={p.day}
        className="rounded-xl px-5 py-4"
        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
      >
        <div className="flex items-center gap-3 mb-3">
          <span
            className="text-xs font-bold px-2 py-1 rounded-lg"
            style={{ background: "linear-gradient(135deg, #fb7185 0%, #f97316 100%)", color: "#fff" }}
          >
            DAY {p.day}
          </span>
          <span className="text-sm font-semibold" style={{ color: "#e2e2f0" }}>{p.focus}</span>
        </div>
        <ul className="flex flex-col gap-2">
          {p.task.map((t, i) => (
            <li key={i} className="flex items-start gap-2 text-sm" style={{ color: "#cbd5e1" }}>
              <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: "#fb7185" }} />
              {t}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
)

// ── Main Component ─────────────────────────────────────────────────────────

const Interview = () => {
  const [activeSection, setActiveSection] = useState("technical")
  const { interviewReport, getReportById } = useInterview();
  const { interviewId } = useParams();


  if (!interviewReport) {
    return (
      <main>
        <h1 id='interviewLoading'></h1>
      </main>
    );
  }

  const navItems = [
    { key: "technical", label: "Technical Questions" },
    { key: "behavioral", label: "Behavioral Questions" },
    { key: "roadmap", label: "Road Map" },
  ]

  return (
    <main
      className="min-h-screen w-full flex flex-col"
      style={{
        background: "radial-gradient(ellipse at 20% 20%, #2a1f3d 0%, #1a1a2e 40%, #0f0f1a 100%)",
      }}
    >
      {/* Top bar */}
      <header className="flex items-center justify-between px-5 md:px-8 py-4 md:py-5 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
        <h1
          className="text-2xl font-bold tracking-tight"
          style={{
            background: "linear-gradient(135deg, #f9a8d4 0%, #fb923c 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          InterviewAI
        </h1>
        {/* Match score — circular progress ring */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold tracking-widest hidden md:block" style={{ color: "#6b6b85" }}>MATCH SCORE</span>
          <div className="flex flex-col items-center gap-1">
          <div className="relative flex items-center justify-center" style={{ width: 56, height: 56 }}>
            <svg width="56" height="56" viewBox="0 0 56 56" style={{ transform: "rotate(-90deg)" }}>
              <circle cx="28" cy="28" r="22" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4" />
              <circle
                cx="28" cy="28" r="22" fill="none"
                stroke="url(#scoreGrad)" strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 22}`}
                strokeDashoffset={`${2 * Math.PI * 22 * (1 - interviewReport.matchScore / 100)}`}
                style={{ transition: "stroke-dashoffset 1s ease" }}
              />
              <defs>
                <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#fb7185" />
                  <stop offset="100%" stopColor="#f97316" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute flex flex-col items-center leading-none">
              <span className="text-sm font-bold" style={{ color: "#fb7185" }}>{interviewReport.matchScore}</span>
              <span className="text-[8px] font-semibold tracking-wider" style={{ color: "#6b6b85" }}>%</span>
            </div>
          </div>
          {/* Label below circle — mobile only */}
          <span className="text-[9px] font-semibold tracking-widest md:hidden" style={{ color: "#6b6b85" }}>MATCH SCORE</span>
          </div>
        </div>
      </header>

      {/* ── MOBILE: stacked layout ── */}
      <div className="flex flex-col md:hidden overflow-y-auto">

        {/* Mobile — Sections nav (horizontal pills) */}
        <div className="px-4 pt-4 pb-2 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
          <p className="text-xs font-semibold tracking-widest mb-3" style={{ color: "#6b6b85" }}>SECTIONS</p>
          <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => setActiveSection(item.key)}
                className="flex-shrink-0 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-150"
                style={
                  activeSection === item.key
                    ? {
                        background: "linear-gradient(135deg, rgba(251,113,133,0.2) 0%, rgba(249,115,22,0.2) 100%)",
                        border: "1px solid rgba(251,113,133,0.35)",
                        color: "#fb7185",
                      }
                    : {
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        color: "#a0a0b8",
                      }
                }
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile — Main content */}
        <section className="px-4 py-5">
          {activeSection === "technical" && <TechnicalView questions={interviewReport.technicalQuestion} />}
          {activeSection === "behavioral" && <BehavioralView questions={interviewReport.behavioralQuestion} />}
          {activeSection === "roadmap" && <RoadMapView plan={interviewReport.preparationPlan} />}
        </section>

        {/* Mobile — Skill Gaps */}
        <div className="px-4 pb-8 border-t pt-5" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
          <p className="text-xs font-semibold tracking-widest mb-4" style={{ color: "#6b6b85" }}>SKILL GAPS</p>
          <div className="flex flex-col gap-3">
            {interviewReport.skillGap.map((g, i) => {
              const c = severityColor[g.severity] || severityColor.low
              return (
                <div key={i} className="rounded-xl px-4 py-3" style={{ background: c.bg, border: `1px solid ${c.border}` }}>
                  <p className="text-xs font-semibold tracking-widest mb-1" style={{ color: c.text }}>{g.severity.toUpperCase()}</p>
                  <p className="text-sm" style={{ color: "#e2e2f0" }}>{g.skill}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* ── DESKTOP: 3-column layout ── */}
      <div className="hidden md:flex flex-1 overflow-hidden" style={{ height: "calc(100vh - 73px)" }}>

        {/* LEFT — Nav */}
        <aside
          className="w-56 flex-shrink-0 flex flex-col gap-2 p-5 border-r"
          style={{ borderColor: "rgba(255,255,255,0.08)" }}
        >
          <p className="text-xs font-semibold tracking-widest mb-3" style={{ color: "#6b6b85" }}>SECTIONS</p>
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => setActiveSection(item.key)}
              className="text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-150"
              style={
                activeSection === item.key
                  ? {
                      background: "linear-gradient(135deg, rgba(251,113,133,0.2) 0%, rgba(249,115,22,0.2) 100%)",
                      border: "1px solid rgba(251,113,133,0.35)",
                      color: "#fb7185",
                    }
                  : {
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.07)",
                      color: "#a0a0b8",
                    }
              }
            >
              {item.label}
            </button>
          ))}
        </aside>

        {/* CENTER — Main content */}
        <section className="flex-1 overflow-y-auto p-6">
          {activeSection === "technical" && <TechnicalView questions={interviewReport.technicalQuestion} />}
          {activeSection === "behavioral" && <BehavioralView questions={interviewReport.behavioralQuestion} />}
          {activeSection === "roadmap" && <RoadMapView plan={interviewReport.preparationPlan} />}
        </section>

        {/* RIGHT — Skill Gaps */}
        <aside
          className="w-64 flex-shrink-0 p-5 border-l overflow-y-auto"
          style={{ borderColor: "rgba(255,255,255,0.08)" }}
        >
          <p className="text-xs font-semibold tracking-widest mb-4" style={{ color: "#6b6b85" }}>SKILL GAPS</p>
          <div className="flex flex-col gap-3">
            {interviewReport.skillGap.map((g, i) => {
              const c = severityColor[g.severity] || severityColor.low
              return (
                <div
                  key={i}
                  className="rounded-xl px-4 py-3"
                  style={{ background: c.bg, border: `1px solid ${c.border}` }}
                >
                  <p className="text-xs font-semibold tracking-widest mb-1" style={{ color: c.text }}>
                    {g.severity.toUpperCase()}
                  </p>
                  <p className="text-sm" style={{ color: "#e2e2f0" }}>{g.skill}</p>
                </div>
              )
            })}
          </div>
        </aside>

      </div>
    </main>
  )
}

export default Interview
