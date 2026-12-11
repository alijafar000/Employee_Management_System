import express from "express";
import {
  createLeave,
  getMyLeaves,
  getProfile,
} from "../controllers/employeeController.js";
import { allow, protect } from "../middleware/auth.js";
import {
  getMyTasks,
  updateMyTaskStatus,
} from "../controllers/taskController.js";

const router = express.Router();

router.use(protect, allow("employee"));

router.get("/profile", getProfile);
router.route("/leaves").get(getMyLeaves).post(createLeave);

router.get("/tasks", getMyTasks);
router.put("/tasks/:id/status", updateMyTaskStatus);

export default router;
