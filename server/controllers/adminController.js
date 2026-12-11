import User from "../models/User.js";
import Department from "../models/Department.js";
import Leave from "../models/Leave.js";
import Attendance from "../models/Attendance.js";

export const getDashboard = async (_req, res, next) => {
  try {
    const [employeeCount, departmentCount, leaves] = await Promise.all([
      User.countDocuments({ role: "employee" }),
      Department.countDocuments(),
      Leave.find().populate("employee", "name email").sort("-createdAt"),
    ]);

    return res.json({
      employees: employeeCount,
      departments: departmentCount,
      leaves,
    });
  } catch (error) {
    return next(error);
  }
};

export const getEmployees = async (_req, res, next) => {
  try {
    const employees = await User.find({ role: "employee" })
      .populate("department", "name")
      .sort("-createdAt");

    return res.json(employees);
  } catch (error) {
    return next(error);
  }
};

export const createEmployee = async (req, res, next) => {
  try {
    const employee = await User.create({
      ...req.body,
      role: "employee",
    });

    return res.status(201).json(employee);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "Email already exists." });
    }
    return next(error);
  }
};

export const updateEmployee = async (req, res, next) => {
  try {
    const updates = { ...req.body };
    delete updates.password;

    const employee = await User.findOneAndUpdate(
      { _id: req.params.id, role: "employee" },
      updates,
      { new: true, runValidators: true },
    ).populate("department", "name");

    if (!employee) {
      return res.status(404).json({ message: "Employee not found." });
    }

    return res.json(employee);
  } catch (error) {
    return next(error);
  }
};

export const deleteEmployee = async (req, res, next) => {
  try {
    const employee = await User.findOneAndDelete({
      _id: req.params.id,
      role: "employee",
    });

    if (!employee) {
      return res.status(404).json({ message: "Employee not found." });
    }

    await Promise.all([
      Leave.deleteMany({ employee: employee._id }),
      Attendance.deleteMany({ employee: employee._id }),
    ]);

    return res.json({ message: "Employee deleted." });
  } catch (error) {
    return next(error);
  }
};

export const updateSalary = async (req, res, next) => {
  try {
    const employee = await User.findOneAndUpdate(
      { _id: req.params.id, role: "employee" },
      {
        salary: {
          amount: req.body.amount,
          month: req.body.month,
          updatedAt: new Date(),
        },
      },
      { new: true },
    );

    if (!employee) {
      return res.status(404).json({ message: "Employee not found." });
    }

    return res.json(employee);
  } catch (error) {
    return next(error);
  }
};

export const getDepartments = async (_req, res, next) => {
  try {
    const departments = await Department.find().sort("name");
    return res.json(departments);
  } catch (error) {
    return next(error);
  }
};

export const createDepartment = async (req, res, next) => {
  try {
    const department = await Department.create(req.body);
    return res.status(201).json(department);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: "Department name already exists.",
      });
    }
    return next(error);
  }
};

export const updateDepartment = async (req, res, next) => {
  try {
    const department = await Department.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true },
    );

    if (!department) {
      return res.status(404).json({ message: "Department not found." });
    }

    return res.json(department);
  } catch (error) {
    return next(error);
  }
};

export const deleteDepartment = async (req, res, next) => {
  try {
    const department = await Department.findByIdAndDelete(req.params.id);

    if (!department) {
      return res.status(404).json({ message: "Department not found." });
    }

    await User.updateMany({ department: req.params.id }, { department: null });
    return res.json({ message: "Department deleted." });
  } catch (error) {
    return next(error);
  }
};

export const getLeaves = async (_req, res, next) => {
  try {
    const leaves = await Leave.find()
      .populate("employee", "name email")
      .sort("-createdAt");

    return res.json(leaves);
  } catch (error) {
    return next(error);
  }
};

export const updateLeaveStatus = async (req, res, next) => {
  try {
    const leave = await Leave.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true },
    );

    if (!leave) {
      return res.status(404).json({ message: "Leave request not found." });
    }

    return res.json(leave);
  } catch (error) {
    return next(error);
  }
};

export const getAttendance = async (req, res, next) => {
  try {
    const date = req.query.date || new Date().toISOString().slice(0, 10);
    const attendance = await Attendance.find({ date })
      .populate("employee", "name email")
      .sort("-createdAt");

    return res.json(attendance);
  } catch (error) {
    return next(error);
  }
};

export const upsertAttendance = async (req, res, next) => {
  try {
    const { employee, date, status } = req.body;
    const attendance = await Attendance.findOneAndUpdate(
      { employee, date },
      { status },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );

    return res.json(attendance);
  } catch (error) {
    return next(error);
  }
};
