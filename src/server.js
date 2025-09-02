import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connect } from "./prismaClient.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";

import clientRoutes from "./routes/clientRoutes.js";
import deviceRoutes from "./routes/deviceRoutes.js";
import deviceTypeRoutes from "./routes/deviceTypeRoutes.js";
import workOrderRoutes from "./routes/workOrderRoutes.js";
import serviceRoutes from "./routes/serviceRoutes.js";
import technicianRoutes from "./routes/technicianRoutes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", clientRoutes);
app.use("/api", deviceRoutes);
app.use("/api", deviceTypeRoutes);
app.use("/api", workOrderRoutes);
app.use("/api", serviceRoutes);
app.use("/api", technicianRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "API de Servicio de Mantenimiento de Equipos",
    version: "1.0.0",
    endpoints: {
      clients: "/api/clients",
      devices: "/api/devices",
      deviceTypes: "/api/device-types",
      workOrders: "/api/work-orders",
      services: "/api/services",
      technicians: "/api/technicians",
    },
  });
});

app.use(notFoundHandler);
app.use(errorHandler);

connect();

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📚 API Documentation disponible en http://localhost:${PORT}`);
});
