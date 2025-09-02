import express from "express";
import {
  createService,
  getServices,
  getServiceById,
  updateService,
  deleteService,
  applyServiceToDevice,
  getDeviceServices,
  getServiceStats,
} from "../controllers/serviceControllers.js";

const router = express.Router();

router.post("/services", createService);
router.get("/services", getServices);
router.get("/services/stats", getServiceStats);
router.get("/services/:id", getServiceById);
router.put("/services/:id", updateService);
router.delete("/services/:id", deleteService);

router.post("/device-services", applyServiceToDevice);
router.get("/devices/:deviceId/services", getDeviceServices);

export default router;
