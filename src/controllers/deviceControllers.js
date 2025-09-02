import prisma from "../prismaClient.js";

// Crear un nuevo dispositivo
export const createDevice = async (req, res) => {
  const { brand, model, serialNumber, problem, notes, clientId, deviceTypeId } =
    req.body;
  try {
    const device = await prisma.device.create({
      data: {
        brand,
        model,
        serialNumber,
        problem,
        notes,
        clientId: Number(clientId),
        deviceTypeId: Number(deviceTypeId),
      },
      include: {
        client: true,
        deviceType: true,
      },
    });
    res.status(201).json(device);
  } catch (error) {
    if (error.code === "P2002") {
      res.status(400).json({ error: "El número de serie ya está registrado" });
    } else {
      res.status(400).json({ error: error.message });
    }
    console.error("Error al crear el dispositivo:", error);
  }
};

// Obtener todos los dispositivos
export const getDevices = async (req, res) => {
  const { status, clientId, deviceTypeId } = req.query;
  try {
    const where = {};

    if (status) where.status = status;
    if (clientId) where.clientId = Number(clientId);
    if (deviceTypeId) where.deviceTypeId = Number(deviceTypeId);

    const devices = await prisma.device.findMany({
      where,
      include: {
        client: true,
        deviceType: true,
        services: {
          include: {
            service: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    res.json(devices);
  } catch (error) {
    res.status(500).json({ error: error.message });
    console.error("Error al obtener los dispositivos:", error);
  }
};

// Obtener un dispositivo por ID
export const getDeviceById = async (req, res) => {
  const { id } = req.params;
  try {
    const device = await prisma.device.findUnique({
      where: { id: Number(id) },
      include: {
        client: true,
        deviceType: true,
        services: {
          include: {
            service: true,
          },
        },
      },
    });
    if (!device) {
      return res.status(404).json({ error: "Dispositivo no encontrado" });
    }
    res.json(device);
  } catch (error) {
    res.status(500).json({ error: error.message });
    console.error("Error al obtener el dispositivo:", error);
  }
};

// Actualizar un dispositivo
export const updateDevice = async (req, res) => {
  const { id } = req.params;
  const { brand, model, serialNumber, problem, status, notes, deviceTypeId } =
    req.body;
  try {
    const device = await prisma.device.update({
      where: { id: Number(id) },
      data: {
        brand,
        model,
        serialNumber,
        problem,
        status,
        notes,
        deviceTypeId: deviceTypeId ? Number(deviceTypeId) : undefined,
      },
      include: {
        client: true,
        deviceType: true,
      },
    });
    res.json(device);
  } catch (error) {
    if (error.code === "P2025") {
      res.status(404).json({ error: "Dispositivo no encontrado" });
    } else if (error.code === "P2002") {
      res.status(400).json({ error: "El número de serie ya está registrado" });
    } else {
      res.status(400).json({ error: error.message });
    }
    console.error("Error al actualizar el dispositivo:", error);
  }
};

// Eliminar un dispositivo
export const deleteDevice = async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.device.delete({
      where: { id: Number(id) },
    });
    res.json({ message: "Dispositivo eliminado exitosamente" });
  } catch (error) {
    if (error.code === "P2025") {
      res.status(404).json({ error: "Dispositivo no encontrado" });
    } else {
      res.status(500).json({ error: error.message });
    }
    console.error("Error al eliminar el dispositivo:", error);
  }
};

// Buscar dispositivos
export const searchDevices = async (req, res) => {
  const { query } = req.query;
  try {
    const devices = await prisma.device.findMany({
      where: {
        OR: [
          { brand: { contains: query, mode: "insensitive" } },
          { model: { contains: query, mode: "insensitive" } },
          { serialNumber: { contains: query, mode: "insensitive" } },
          { problem: { contains: query, mode: "insensitive" } },
        ],
      },
      include: {
        client: true,
        deviceType: true,
      },
      take: 10,
    });
    res.json(devices);
  } catch (error) {
    res.status(500).json({ error: error.message });
    console.error("Error al buscar dispositivos:", error);
  }
};

// Obtener estadísticas de dispositivos
export const getDeviceStats = async (req, res) => {
  try {
    const stats = await prisma.device.groupBy({
      by: ["status"],
      _count: {
        status: true,
      },
    });

    const totalDevices = await prisma.device.count();
    const devicesByType = await prisma.device.groupBy({
      by: ["deviceTypeId"],
      _count: {
        deviceTypeId: true,
      },
      include: {
        deviceType: true,
      },
    });

    res.json({
      totalDevices,
      statusBreakdown: stats,
      devicesByType,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
    console.error("Error al obtener estadísticas:", error);
  }
};
