import jwt from "jsonwebtoken";
import User from "../models/User.js";

const createToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

export const login = async (req, res, next) => {
  try {
    const { email, password, role } = req.body;
    const user = await User.findOne({ email: email?.toLowerCase() }).select(
      "+password",
    );

    const invalidLogin = !user || !(await user.matchPassword(password));
    const wrongPortal = role && user?.role !== role;

    if (invalidLogin || wrongPortal) {
      return res.status(401).json({
        message: "Invalid email, password, or portal.",
      });
    }

    const safeUser = await User.findById(user._id).populate(
      "department",
      "name",
    );

    return res.json({
      token: createToken(user._id),
      user: safeUser,
    });
  } catch (error) {
    return next(error);
  }
};

export const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate(
      "department",
      "name",
    );

    return res.json(user);
  } catch (error) {
    return next(error);
  }
};

export const changePassword = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select("+password");
    const passwordMatches = await user.matchPassword(req.body.currentPassword);

    if (!passwordMatches) {
      return res.status(400).json({
        message: "Current password is incorrect.",
      });
    }

    user.password = req.body.newPassword;
    await user.save();

    return res.json({ message: "Password updated successfully." });
  } catch (error) {
    return next(error);
  }
};
