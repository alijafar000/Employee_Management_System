import express from "express";
import {
  createDepartment,
  createEmployee,
  deleteDepartment,
  deleteEmployee,
  getAttendance,
  getDashboard,
  getDepartments,
  getEmployees,
  getLeaves,
  updateDepartment,
  updateEmployee,
  updateLeaveStatus,
  updateSalary,
  upsertAttendance,
} from "../controllers/adminController.js";
import { allow, protect } from "../middleware/auth.js";
import { createTask, getAdminTasks } from "../controllers/taskController.js";

const router = express.Router();

router.use(protect, allow("admin"));

router.get("/dashboard", getDashboard);

router.route("/employees").get(getEmployees).post(createEmployee);

router.route("/employees/:id").put(updateEmployee).delete(deleteEmployee);

router.put("/employees/:id/salary", updateSalary);

router.route("/departments").get(getDepartments).post(createDepartment);

router.route("/departments/:id").put(updateDepartment).delete(deleteDepartment);

router.get("/leaves", getLeaves);
router.put("/leaves/:id", updateLeaveStatus);

router.route("/tasks").get(getAdminTasks).post(createTask);

router.route("/attendance").get(getAttendance).put(upsertAttendance);

export default router;
