import express from "express";
import { getDashboardSummary } from "../controllers/dashboard.controller.js";
import { authorize, protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/summary", protect, authorize("SUPER_ADMIN", "HR_ADMIN", "MANAGER"), getDashboardSummary);

export default router;
