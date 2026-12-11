import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      throw new Error("Token missing");
    }

    const { id } = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(id);

    if (!req.user) {
      throw new Error("User not found");
    }

    return next();
  } catch (_error) {
    return res.status(401).json({
      message: "Unauthorized. Please sign in again.",
    });
  }
};

export const allow =
  (...roles) =>
  (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access denied." });
    }

    return next();
  };
