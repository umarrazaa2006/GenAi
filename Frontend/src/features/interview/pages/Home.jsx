import React, { useState, useRef } from "react";
import { useInterview } from "../hooks/useInterview.js";
import { useNavigate } from "react-router";

const Home = () => {
  const { loading, generateReport, interviewReports, interviewReport } =
    useInterview();
  const [jobDescription, setJobDescription] = useState("");
  const [selfDescription, setSelfDescription] = useState("");
  const [resumeFileName, setResumeFileName] = useState("");
  const resumeInputRef = useRef();

  const navigate = useNavigate();

  const handleGenerateReport = async () => {
    const resumeFile = resumeInputRef.current.files[0];
    try {
      const data = await generateReport({
        selfDescription,
        jobDescription,
        resumeFile,
      });
      navigate(`/interview/${data.interviewReport._id}`);
    } catch (err) {
      console.log(err);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setResumeFileName(file ? file.name : "");
  };

  if (loading) {
    return (
      <main>
        <h1 id="interviewLoading"></h1>
      </main>
    );
  }

  return (
    <main
      className="min-h-screen w-full flex flex-col items-center justify-between py-10"
      style={{
        background:
          "radial-gradient(ellipse at 20% 20%, #2a1f3d 0%, #1a1a2e 40%, #0f0f1a 100%)",
      }}
    >
      {/* Header */}
      <div className="flex flex-col items-center mt-10 mb-8">
        <h1
          className="text-4xl font-bold tracking-tight"
          style={{
            background: "linear-gradient(135deg, #f9a8d4 0%, #fb923c 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          InterviewAI
        </h1>
        <p className="text-sm mt-2" style={{ color: "#a0a0b8" }}>
          Precision insights for your next big role.
        </p>
      </div>

      {/* Card */}
      <div
        className="w-full max-w-5xl rounded-2xl px-8 py-10"
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.1)",
          backdropFilter: "blur(20px)",
        }}
      >
        {/* Card Header */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-semibold text-white">
            Create Your Custom Interview Plan
          </h2>
          <p className="text-sm mt-2" style={{ color: "#a0a0b8" }}>
            Let our AI analyze the job requirements and your profile to build a
            winning strategy.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Left: Target Job Description */}
          <div
            className="md:w-1/2 rounded-xl p-5 flex flex-col"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <label
                className="text-xs font-semibold tracking-widest"
                style={{ color: "#a0a0b8" }}
              >
                TARGET JOB DESCRIPTION{" "}
                <span className="ml-2" style={{ color: "#fb7185" }}>
                  REQUIRED
                </span>
              </label>
              <span className="text-xs" style={{ color: "#6b6b85" }}>
                0 / 5000 chars
              </span>
            </div>
            <textarea
              onChange={(e) => setJobDescription(e.target.value)}
              name="jobDescription"
              placeholder="Paste the full job description here... e.g. 'Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale system design...'"
              className="flex-1 resize-none min-h-[360px] rounded-xl px-4 py-3 text-sm outline-none"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "#e2e2f0",
                caretColor: "#fb7185",
              }}
            />
          </div>

          {/* Right: Profile / Upload */}
          <div
            className="md:w-1/2 rounded-xl p-5 flex flex-col"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            {/* Section label */}
            <div className="mb-4">
              <label
                className="text-xs font-semibold tracking-widest"
                style={{ color: "#a0a0b8" }}
              >
                YOUR PROFILE
              </label>
              <p className="text-xs mt-1" style={{ color: "#6b6b85" }}>
                Upload Resume{" "}
                <span style={{ color: "#fb7185" }}>BEST RESULTS</span>
              </p>
            </div>

            {/* Upload area */}
            <label
              className="flex items-center justify-center h-36 rounded-xl cursor-pointer transition-all duration-150"
              style={{
                border: resumeFileName
                  ? "2px dashed rgba(52,211,153,0.4)"
                  : "2px dashed rgba(255,255,255,0.15)",
                background: resumeFileName
                  ? "rgba(52,211,153,0.06)"
                  : "rgba(255,255,255,0.03)",
              }}
            >
              <div className="text-center">
                {resumeFileName ? (
                  <>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="mx-auto mb-2 h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="#34d399"
                      strokeWidth={1.8}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <div
                      className="text-sm font-medium"
                      style={{ color: "#34d399" }}
                    >
                      {resumeFileName}
                    </div>
                    <div className="text-xs mt-1" style={{ color: "#6b6b85" }}>
                      Click to change file
                    </div>
                  </>
                ) : (
                  <>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="mx-auto mb-2 h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="#fb7185"
                      strokeWidth={1.8}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M7 16v4h10v-4M12 12v8m-4-8l4-4 4 4"
                      />
                    </svg>
                    <div className="text-sm" style={{ color: "#e2e2f0" }}>
                      Click to upload or drag & drop
                    </div>
                    <div className="text-xs mt-1" style={{ color: "#6b6b85" }}>
                      ONLY PDF(Max 3MB)
                    </div>
                  </>
                )}
              </div>
              <input
                ref={resumeInputRef}
                type="file"
                name="resume"
                accept=".pdf"
                className="hidden"
                onChange={handleFileChange}
              />
            </label>

            {/* Divider */}
            <div className="flex items-center my-5 gap-3">
              <div
                className="flex-1 h-px"
                style={{ background: "rgba(255,255,255,0.1)" }}
              />
              <span className="text-xs" style={{ color: "#6b6b85" }}>
                OR
              </span>
              <div
                className="flex-1 h-px"
                style={{ background: "rgba(255,255,255,0.1)" }}
              />
            </div>

            {/* Self-description */}
            <label
              className="text-xs font-semibold tracking-widest mb-2"
              style={{ color: "#a0a0b8" }}
            >
              QUICK SELF-DESCRIPTION
            </label>
            <textarea
              onChange={(e) => setSelfDescription(e.target.value)}
              name="selfDescription"
              placeholder="Briefly describe your experience, key skills, and years of experience if you don't have a resume handy..."
              className="resize-none min-h-[120px] rounded-xl px-4 py-3 text-sm outline-none"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "#e2e2f0",
                caretColor: "#fb7185",
              }}
            />

            <p className="mt-3 text-xs" style={{ color: "#6b6b85" }}>
              Either a Resume or a Self Description is required to generate a
              personalized plan.
            </p>

            {/* Generate Button */}
            <div className="mt-6 flex justify-end">
              <button
                onClick={handleGenerateReport}
                className="px-6 py-3 rounded-xl font-bold text-sm tracking-widest flex items-center gap-2 transition-all duration-150 active:scale-95"
                style={{
                  background:
                    "linear-gradient(135deg, #fb7185 0%, #f97316 100%)",
                  color: "#fff",
                  boxShadow: "0 4px 24px rgba(251,113,133,0.35)",
                }}
              >
                Generate My Interview Strategy
                <svg
                  width="18"
                  height="16"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path d="M6 18L18 6M18 6H8M18 6V16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <p className="mt-6 text-xs" style={{ color: "#6b6b85" }}>
          AI-Powered Strategy Generation · Approx 30s
        </p>
      </div>

      {/* Recent Reports */}
      {interviewReports.length > 0 && (
        <div className="w-full max-w-5xl mt-10">
          <h3
            className="text-lg font-semibold mb-4"
            style={{ color: "#e2e2f0" }}
          >
            Recent Interview Plans
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {interviewReports.map((interviewReport) => (
              <div
                key={interviewReport._id}
                onClick={() => navigate(`/interview/${interviewReport._id}`)}
                className="rounded-xl p-5 cursor-pointer transition-all duration-200 hover:-translate-y-1"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  backdropFilter: "blur(20px)",
                }}
              >
                {/* Title */}
                <h4
                  className="text-md font-bold mb-3 truncate"
                  style={{ color: "#e2e2f0" }}
                >
                  {interviewReport.title}
                </h4>

                {/* Match Score Badge */}
                <div className="flex items-center gap-2 mb-3">
                  <div
                    className="flex-1 h-1.5 rounded-full overflow-hidden"
                    style={{ background: "rgba(255,255,255,0.08)" }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${interviewReport.matchScore}%`,
                        background:
                          "linear-gradient(135deg, #fb7185 0%, #f97316 100%)",
                      }}
                    />
                  </div>
                  <span
                    className="text-xs font-semibold"
                    style={{ color: "#fb7185" }}
                  >
                    {interviewReport.matchScore}%
                  </span>
                </div>

                {/* Date */}
                <div className="flex items-center gap-2">
                  <svg
                    width="14"
                    height="14"
                    fill="none"
                    stroke="#6b6b85"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                  </svg>
                  <p className="text-xs" style={{ color: "#6b6b85" }}>
                    {new Date(interviewReport.createdAt).toLocaleDateString(
                      "en-US",
                      { month: "short", day: "numeric", year: "numeric" },
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer */}
      <div
        className="flex gap-6 text-xs mt-8 pb-2"
        style={{ color: "#6b6b85" }}
      >
        <span>© 2026 InterviewAI. All rights reserved.</span>
        <span className="cursor-pointer hover:text-pink-400 transition-colors">
          Privacy Policy
        </span>
        <span className="cursor-pointer hover:text-pink-400 transition-colors">
          Terms of Service
        </span>
        <span className="cursor-pointer hover:text-pink-400 transition-colors">
          Help Center
        </span>
        <span>Developed By Umar</span>
      </div>
    </main>
  );
};

export default Home;
