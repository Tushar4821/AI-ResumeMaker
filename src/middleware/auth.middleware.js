import jwt from "jsonwebtoken";
import { ApiError } from "../utils/ApiError.js";
import { Blacklist } from "../models/blacklist.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { User } from "../models/user.model.js"; // 👈 ADD THIS

const authUser = asyncHandler(async (req, res, next) => {
    const token =
        req.cookies?.token ||
        req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
        throw new ApiError(401, "Token not provided");
    }

    const isTokenBlacklisted = await Blacklist.findOne({ token });
    if (isTokenBlacklisted) {
        throw new ApiError(400, "Token already blacklisted");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    req.user = user; // ✅ now controller gets full user

    next();
});

export { authUser };