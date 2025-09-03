import express from "express";
import * as caseController from "../controllers/caseController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
const router = express.Router();

router.get("/", authMiddleware, caseController.getCases);
router.get("/:id", authMiddleware, caseController.getCaseById);
router.post("/", authMiddleware, caseController.createCase);
router.patch("/:id", authMiddleware, caseController.updateCase);
router.delete("/:id", authMiddleware, caseController.deleteCase);

export default router;