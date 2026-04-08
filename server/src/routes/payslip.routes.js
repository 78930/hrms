import express from "express";
import {
  downloadPayslipPdf,
  getEmployeePayslips,
  getMyPayslips
} from "../controllers/payslip.controller.js";
import { authorize, protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/mine", protect, getMyPayslips);
router.get("/:id/pdf", protect, downloadPayslipPdf);
router.get("/employee/:employeeId", protect, authorize("SUPER_ADMIN", "HR_ADMIN", "MANAGER"), getEmployeePayslips);

export default router;
