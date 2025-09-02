import express from "express";
import {
  createDevice,
  getDevices,
  getDeviceById,
  updateDevice,
  deleteDevice,
  searchDevices,
  getDeviceStats,
} from "../controllers/deviceControllers.js";

const router = express.Router();

router.post("/devices", createDevice);
router.get("/devices", getDevices);
router.get("/devices/search", searchDevices);
router.get("/devices/stats", getDeviceStats);
router.get("/devices/:id", getDeviceById);
router.put("/devices/:id", updateDevice);
router.delete("/devices/:id", deleteDevice);

export default router;
