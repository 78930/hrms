import express from "express";
import {
  createDepartment,
  deleteDepartment,
  getDepartments
} from "../controllers/department.controller.js";
import { authorize, protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", protect, getDepartments);
router.post("/", protect, authorize("SUPER_ADMIN", "HR_ADMIN"), createDepartment);
router.delete("/:id", protect, authorize("SUPER_ADMIN", "HR_ADMIN"), deleteDepartment);

export default router;
