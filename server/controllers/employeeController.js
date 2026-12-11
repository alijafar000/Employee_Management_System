import Leave from "../models/Leave.js";
import User from "../models/User.js";

export const getProfile = async (req, res, next) => {
  try {
    const employee = await User.findById(req.user._id).populate(
      "department",
      "name",
    );

    return res.json(employee);
  } catch (error) {
    return next(error);
  }
};

export const getMyLeaves = async (req, res, next) => {
  try {
    const leaves = await Leave.find({ employee: req.user._id }).sort(
      "-createdAt",
    );

    return res.json(leaves);
  } catch (error) {
    return next(error);
  }
};

export const createLeave = async (req, res, next) => {
  try {
    const { type, from, to, description } = req.body;

    if (new Date(to) < new Date(from)) {
      return res.status(400).json({
        message: "End date must be after start date.",
      });
    }

    const leave = await Leave.create({
      employee: req.user._id,
      type,
      from,
      to,
      description,
    });

    return res.status(201).json(leave);
  } catch (error) {
    return next(error);
  }
};
