import express from "express";
import {
  createBranch,
  deleteBranch,
  getBranches,
  updateBranch
} from "../controllers/branch.controller.js";
import { authorize, protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", protect, getBranches);
router.post("/", protect, authorize("SUPER_ADMIN", "HR_ADMIN"), createBranch);
router.put("/:id", protect, authorize("SUPER_ADMIN", "HR_ADMIN"), updateBranch);
router.delete("/:id", protect, authorize("SUPER_ADMIN", "HR_ADMIN"), deleteBranch);

export default router;
