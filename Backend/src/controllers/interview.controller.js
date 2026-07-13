const pdfParse = require("pdf-parse");
const generateInterviewReport = require("../services/ai.service");
const interviewReportModel = require("../models/interviewReport.model");

async function generateInterViewController(req, res) {
  const resumeContent = await new pdfParse.PDFParse(
    Uint8Array.from(req.file.buffer),
  ).getText();
  const { selfDescription, jobDescription } = req.body;

  const interviewReportByAi = await generateInterviewReport({
    resume: resumeContent,
    selfDescription,
    jobDescription,
  });

  const interviewReport = await interviewReportModel.create({
    user: req.user.id,
    resume: resumeContent.text,
    selfDescription,
    jobDescription,
    ...interviewReportByAi,
  });

  res.status(201).json({
    message: "Interview Report Generated Successfully",
    interviewReport,
  });
}

async function getInterviewByIdController(req, res) {
  const { interviewId } = req.params;

  const interviewReport = await interviewReportModel.findOne({
    _id: interviewId,
    user: req.user.id,
  });

  if (!interviewReport) {
    return res.status(404).json({ message: "Interview Report not found" });
  }

  res.status(200).json({ message: "Interview Report found", interviewReport });
}

async function getAllInterviewReportsController(req, res) {
  const interviews = await interviewReportModel.find({ user: req.user.id }).sort({ createdAt: -1 }).select("-resume -selfDescription -jobDescription -__v -behavioralQuestion -technicalQuestion -skillGap -preparationPlan");
  res.status(200).json({ message: "Interview Reports found", interviews });
}

module.exports = { generateInterViewController, getInterviewByIdController, getAllInterviewReportsController };
