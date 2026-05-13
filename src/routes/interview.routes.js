import { Router } from "express";
import { authUser } from "../middleware/auth.middleware.js";
import { upload } from "../middleware/file.middleware.js";
import { generateReport, 
    getAllInterviewReports,
     getInterviewReportById } from "../controller/interview.controller.js";



const router = Router()

router.route("/").post(authUser,upload.single("resume"),generateReport)

router.route("/report/:interviewId").get(authUser,getInterviewReportById)

router.route("/").get(authUser,getAllInterviewReports)
    

export default Router