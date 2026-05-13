import express from "express"
import cors from 'cors'
import cookieParser from "cookie-parser";

const app = express()





//CONFIGURATION

//CORS
app.use(cors({
    origin : process.env.CORS_ORIGIN,
    credentials : true
}))


app.use(express.json({limit : "50kb"}))
app.use(express.urlencoded({ extended: true, limit: "50kb" }))
app.use(express.static("public"))
app.use(cookieParser())

//ROUTES
import authRouter from "./routes/auth.routes.js"
import interviewRouter from "./routes/interview.routes.js"


//ROUTES DECLERATION
app.use("/api/auth",authRouter)
app.use("/api/interview",interviewRouter)


export {app}