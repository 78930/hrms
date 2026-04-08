import express from "express";
import {
  applyLeave,
  approveLeave,
  getLeaves,
  getLeaveTypes,
  getMyLeaves,
  rejectLeave
} from "../controllers/leave.controller.js";
import { authorize, protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/types", protect, getLeaveTypes);
router.get("/mine", protect, getMyLeaves);
router.get("/", protect, authorize("SUPER_ADMIN", "HR_ADMIN", "MANAGER"), getLeaves);
router.post("/", protect, applyLeave);
router.patch("/:id/approve", protect, authorize("SUPER_ADMIN", "HR_ADMIN", "MANAGER"), approveLeave);
router.patch("/:id/reject", protect, authorize("SUPER_ADMIN", "HR_ADMIN", "MANAGER"), rejectLeave);

export default router;
