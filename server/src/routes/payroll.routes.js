import express from "express";
import {
  getPayrollRuns,
  getPayrollSummary,
  runPayroll
} from "../controllers/payroll.controller.js";
import { authorize, protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/run", protect, authorize("SUPER_ADMIN", "HR_ADMIN"), runPayroll);
router.get("/runs", protect, authorize("SUPER_ADMIN", "HR_ADMIN", "MANAGER"), getPayrollRuns);
router.get("/summary", protect, authorize("SUPER_ADMIN", "HR_ADMIN", "MANAGER"), getPayrollSummary);

export default router;
