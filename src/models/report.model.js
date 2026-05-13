import mongoose,{Schema} from "mongoose"


const technicalQuestionSchema = new Schema({
    questions : {
        type : String,
        required : [true, "technical Question is required"],
    },
    intention : {
        type : String,
        required : true,
    },
    answer : {
        type : String,
        required : [true,"answer is required"]
    }
},{_id : false})

const behavioralQuestionSchema = new Schema({
     questions : {
        type : String,
        required : [true, "technical Question is required"],
    },
    intention : {
        type : String,
        required : true,
    },
    answer : {
        type : String,
        required : [true,"answer is required"]
    }
},{_id : false})

const skillGapsSchema = new Schema({
    skill : {
        type : String,
        required : [true,"skill is required"],
    },
    serverity : {
        type : String,
        enum : ["low","medium","high"],
        required : [true,"severity is required"],
    }
},{_id : false})

const preparationPlanSchema = new Schema({
    day : {
        type : Number,
        required : [true,"day is required"],
    },
    focus : {
        type : String,
        required : [true,"focus is required"],
    },
    tasks : [{
        type : String,
        required : [true, "tasks is required"]
    }]
})

const reportSchema = new Schema({
    jobDescription : {
        type : String,
        required : true,
    },
    resumeText : {
        type : String,
    },
    selfDescription : {
        type : String,
    },
    matchScore : {
        type : Number,
        min : 0,
        max :100,
    },
    technicalQuestions : [technicalQuestionSchema],
    behavioralQuestions : [behavioralQuestionSchema],
    skillGaps : [skillGapsSchema],
    preparationPlan : [preparationPlanSchema],
    user : {
     type : Schema.Types.ObjectId,
     ref : "User"
    },
    title : {
        type : String,
        required : true
    }
},{timestamps : true})


export const Report = mongoose.model("Report",reportSchema)


