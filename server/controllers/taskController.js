import Task from "../models/Task.js";
import User from "../models/User.js";
import { sendTaskAssignedEmail } from "../services/emailService.js";

export const getAdminTasks = async (_req, res, next) => {
  try {
    const tasks = await Task.find()
      .populate("employee", "name email")
      .populate("assignedBy", "name")
      .sort("-createdAt");

    return res.json(tasks);
  } catch (error) {
    return next(error);
  }
};

export const createTask = async (req, res, next) => {
  try {
    const { title, description, category, dueDate, employee } = req.body;
    const employeeUser = await User.findOne({
      _id: employee,
      role: "employee",
    });

    if (!employeeUser) {
      return res.status(404).json({ message: "Employee not found." });
    }

    const task = await Task.create({
      title,
      description,
      category,
      dueDate,
      employee,
      assignedBy: req.user._id,
    });

    const emailSent = await sendTaskAssignedEmail({
      employee: employeeUser,
      task,
    });

    return res.status(201).json({
      task,
      emailSent,
      message: emailSent
        ? "Task assigned and email notification sent via Brevo."
        : "Task assigned. Email skipped because Brevo API key is not configured.",
    });
  } catch (error) {
    return next(error);
  }
};export const getMyTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find({ employee: req.user._id })
      .populate("assignedBy", "name")
      .sort("-createdAt");

    return res.json(tasks);
  } catch (error) {
    return next(error);
  }
};

export const updateMyTaskStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const allowedStatuses = ["Accepted", "Completed", "Failed"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid task status." });
    }

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, employee: req.user._id },
      { status },
      { new: true },
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found." });
    }

    return res.json(task);
  } catch (error) {
    return next(error);
  }
};
