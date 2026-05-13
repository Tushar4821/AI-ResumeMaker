import mongoose,{Schema} from "mongoose";

const blacklistTokenSchema = new Schema({
    token : {
        type : String,
        required : [true,"token is required to be blacklisted"]
    }
},{timestamps : true})

export const Blacklist = mongoose.model("Blacklist",blacklistTokenSchema)