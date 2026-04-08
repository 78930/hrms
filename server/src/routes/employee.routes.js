import express from "express";
import {
  deleteEmployee,
  getEmployeeById,
  getEmployees,
  updateEmployee
} from "../controllers/employee.controller.js";
import { authorize, protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", protect, authorize("SUPER_ADMIN", "HR_ADMIN", "MANAGER"), getEmployees);
router.get("/:id", protect, authorize("SUPER_ADMIN", "HR_ADMIN", "MANAGER"), getEmployeeById);
router.put("/:id", protect, authorize("SUPER_ADMIN", "HR_ADMIN"), updateEmployee);
router.delete("/:id", protect, authorize("SUPER_ADMIN"), deleteEmployee);

export default router;
