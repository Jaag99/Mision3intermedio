import express from "express";
import {
  createTechnician,
  getTechnicians,
  getTechnicianById,
  updateTechnician,
  deleteTechnician,
  getTechnicianWorkOrders,
  getTechnicianStats,
} from "../controllers/technicianControllers.js";

const router = express.Router();

router.post("/technicians", createTechnician);
router.get("/technicians", getTechnicians);
router.get("/technicians/:id", getTechnicianById);
router.put("/technicians/:id", updateTechnician);
router.delete("/technicians/:id", deleteTechnician);

router.get("/technicians/:id/work-orders", getTechnicianWorkOrders);
router.get("/technicians/:id/stats", getTechnicianStats);

export default router;
