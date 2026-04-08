import express from "express";
import {
  attendanceSummary,
  checkIn,
  checkOut,
  myAttendance
} from "../controllers/attendance.controller.js";
import { authorize, protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/check-in", protect, authorize("EMPLOYEE", "MANAGER", "HR_ADMIN", "SUPER_ADMIN"), checkIn);
router.post("/check-out", protect, authorize("EMPLOYEE", "MANAGER", "HR_ADMIN", "SUPER_ADMIN"), checkOut);
router.get("/me", protect, myAttendance);
router.get("/summary", protect, authorize("SUPER_ADMIN", "HR_ADMIN", "MANAGER"), attendanceSummary);

export default router;
