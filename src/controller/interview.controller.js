import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import {asyncHandler} from "../utils/asyncHandler.js"
import { Report } from "../models/report.model.js";
import { createRequire } from "module"
const require = createRequire(import.meta.url)
const pdfParse = require("pdf-parse")
import {generateInterviewReport} from "../services/ai.service.js"
import mongoose from "mongoose";


const generateReport = asyncHandler(async (req, res) => {
  console.log("1. Controller started");

  if (!req.file) {
    throw new ApiError(400, "Resume file is required");
  }

  // Ensure buffer exists (common issue with Multer diskStorage vs memoryStorage)
  if (!req.file.buffer) {
    console.error("❌ req.file.buffer is empty. Check your Multer storage config!");
    throw new ApiError(500, "Internal Server Error: File buffer missing");
  }

  const { selfDescription, jobDescription } = req.body;

  console.log("3. Starting PDF parse...");
  const data = await pdfParse(req.file.buffer);
  const resumeContent = data.text;
  console.log("4. PDF parsed successfully");

  console.log("5. Calling AI Service...");
  // Check ai.service.js to ensure it's not hanging on genAI.models.get()
  const interviewReportByAi = await generateInterviewReport({
    resume: resumeContent,
    selfDescription,
    jobDescription,
  });
  console.log("6. AI call finished");

  const interviewReport = await Report.create({
    user: req.user._id,
    resume: resumeContent,
    selfDescription,
    jobDescription,
    ...interviewReportByAi,
  });

  return res.status(201).json(
    new ApiResponse(201, interviewReport, "Report generated successfully")
  );
});



const getInterviewReportById = asyncHandler(async (req, res) => {
  const { interviewId } = req.params;

  if (!interviewId) {
    throw new ApiError(400, "Interview ID is required");
  }

  // Check valid ObjectId
  if (!mongoose.Types.ObjectId.isValid(interviewId)) {
    throw new ApiError(400, "Invalid Interview ID");
  }

  const interviewReport = await Report.findOne({
    _id: interviewId,
    user: req.user.id,
  });

  if (!interviewReport) {
    throw new ApiError(404, "Interview report not found");
  }

  return res.status(200).json(
    new ApiResponse(200, interviewReport, "Report fetched successfully")
  );
});

const getAllInterviewReports = asyncHandler(async(req,res)=> {
  const interviewReports = await Report.find({user : req.user.id})
  .sort({createdAt : -1})
  .select("-resume selfDescription jobDescription preparationPlan skillGaps behavioralQuestions")
  return res
  .status(200)
  .json(
    new ApiResponse(200,interviewReports,"all reports fetched successfully")
  )
})

export {generateReport,getInterviewReportById ,getAllInterviewReports}