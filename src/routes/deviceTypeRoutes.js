import express from "express";
import {
  createDeviceType,
  getDeviceTypes,
  getDeviceTypeById,
  updateDeviceType,
  deleteDeviceType,
  getDevicesByType,
} from "../controllers/deviceTypeControllers.js";

const router = express.Router();

router.post("/device-types", createDeviceType);
router.get("/device-types", getDeviceTypes);
router.get("/device-types/:id", getDeviceTypeById);
router.put("/device-types/:id", updateDeviceType);
router.delete("/device-types/:id", deleteDeviceType);

router.get("/device-types/:id/devices", getDevicesByType);

export default router;
