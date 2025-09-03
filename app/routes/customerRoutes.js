import express from "express";
import * as customerController from "../controllers/customerController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
const router = express.Router();

router.get("/", authMiddleware, customerController.getCustomers);
router.post("/", authMiddleware, customerController.createCustomer);
router.patch("/:id", authMiddleware, customerController.updateCustomer);
router.delete("/:id", authMiddleware, customerController.deleteCustomer);

export default router;