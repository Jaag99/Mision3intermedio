import express from "express";
import {
  createWorkOrder,
  getWorkOrders,
  getWorkOrderById,
  updateWorkOrder,
  deleteWorkOrder,
  assignTechnician,
  getWorkOrderStats,
} from "../controllers/workOrderControllers.js";

const router = express.Router();

router.post("/work-orders", createWorkOrder);
router.get("/work-orders", getWorkOrders);
router.get("/work-orders/stats", getWorkOrderStats);
router.get("/work-orders/:id", getWorkOrderById);
router.put("/work-orders/:id", updateWorkOrder);
router.delete("/work-orders/:id", deleteWorkOrder);
router.patch("/work-orders/:id/assign", assignTechnician);

export default router;
