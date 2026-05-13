import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import {asyncHandler} from "../utils/asyncHandler.js"
import {User} from "../models/user.model.js"
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import { Blacklist } from "../models/blacklist.model.js";

const registerUser =asyncHandler(async(req,res)=> {
     const {username,email,password} = req.body
     if (
        [ email, username, password].some((field) => !field || field.trim() === "")
    ) {
        throw new ApiError(400, "All fields are required")
    }
     const existedUser = await User.findOne({
        $or : [{username},{email}]
     })
     if(existedUser){
        throw new ApiError(409,"user already exists")
     }
     const hash = await bcrypt.hash(password,10)
     const user = await User.create({
        username,
        email,
        password : hash,
     })
     const token = jwt.sign(
        {id : user._id,username : user.username},
        process.env.JWT_SECRET,
        {expiresIn : "1d"}
     )
     res.cookie("token",token)
     const createdUser = await User.findById(user._id).select("-password")
     if(!createdUser){
        throw new ApiError(400,"something went wrong while registering user")
     }
     return res
     .status(200)
     .json(
        new ApiResponse(201,createdUser,"user created Successfully")
     )

})

const loginUser = asyncHandler(async(req,res)=> {
    const {username,password} = req.body
    if(!username || !password){
        throw new ApiError(400,"all fields are required")
    }
    const user = await User.findOne({username})
    if(!user){
        throw new ApiError(400,"username does not exist")
    }
    const isPasswordValid = await bcrypt.compare(password,user.password)
    if(!isPasswordValid){
        throw new ApiError(400,"invalid password")
    }
    const token = jwt.sign(
        {
            id : user._id,username : user.username
        },
        process.env.JWT_SECRET,
        {expiresIn : "1d"}
    )
    res.cookie("token",token)
     const loggedInUser = await User.findById(user._id).select("-password")
     return res
     .status(200)
     .json(
        new ApiResponse(200,loggedInUser,"user logged in successfully")
     )
})

const logoutUser = asyncHandler(async (req, res) => {
    const token = req.cookies?.token

    if (!token) {
        return res
            .status(200)
            .json(new ApiResponse(200, {}, "User already logged out"))
    }

    await Blacklist.create({ token })

    res.clearCookie("token")

    return res
        .status(200)
        .json(
            new ApiResponse(200, {}, "User logged out successfully")
        )
})

const getUser = asyncHandler(async(req,res)=> {
    const user = await User.findById(req.user._id).select("-password")
    if (!user) {
    throw new ApiError(404, "User not found")
}
    return res
    .status(200)
    .json(
        new ApiResponse(200,user,"user fetched Successfully")
    )

})

export {registerUser,loginUser,logoutUser,getUser
}