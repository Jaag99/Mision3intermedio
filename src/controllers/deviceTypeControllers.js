import prisma from "../prismaClient.js";

// Crear un nuevo tipo de dispositivo
export const createDeviceType = async (req, res) => {
  const { name, description, category } = req.body;
  try {
    const deviceType = await prisma.deviceType.create({
      data: { name, description, category },
    });
    res.status(201).json(deviceType);
  } catch (error) {
    if (error.code === "P2002") {
      res
        .status(400)
        .json({ error: "El nombre del tipo de dispositivo ya existe" });
    } else {
      res.status(400).json({ error: error.message });
    }
    console.error("Error al crear el tipo de dispositivo:", error);
  }
};

// Obtener todos los tipos de dispositivos
export const getDeviceTypes = async (req, res) => {
  const { category } = req.query;
  try {
    const where = {};
    if (category) where.category = category;

    const deviceTypes = await prisma.deviceType.findMany({
      where,
      include: {
        _count: {
          select: {
            devices: true,
          },
        },
      },
      orderBy: {
        name: "asc",
      },
    });
    res.json(deviceTypes);
  } catch (error) {
    res.status(500).json({ error: error.message });
    console.error("Error al obtener los tipos de dispositivos:", error);
  }
};

// Obtener un tipo de dispositivo por ID
export const getDeviceTypeById = async (req, res) => {
  const { id } = req.params;
  try {
    const deviceType = await prisma.deviceType.findUnique({
      where: { id: Number(id) },
      include: {
        devices: {
          include: {
            client: true,
          },
        },
      },
    });
    if (!deviceType) {
      return res
        .status(404)
        .json({ error: "Tipo de dispositivo no encontrado" });
    }
    res.json(deviceType);
  } catch (error) {
    res.status(500).json({ error: error.message });
    console.error("Error al obtener el tipo de dispositivo:", error);
  }
};

// Actualizar un tipo de dispositivo
export const updateDeviceType = async (req, res) => {
  const { id } = req.params;
  const { name, description, category } = req.body;
  try {
    const deviceType = await prisma.deviceType.update({
      where: { id: Number(id) },
      data: { name, description, category },
    });
    res.json(deviceType);
  } catch (error) {
    if (error.code === "P2025") {
      res.status(404).json({ error: "Tipo de dispositivo no encontrado" });
    } else if (error.code === "P2002") {
      res
        .status(400)
        .json({ error: "El nombre del tipo de dispositivo ya existe" });
    } else {
      res.status(400).json({ error: error.message });
    }
    console.error("Error al actualizar el tipo de dispositivo:", error);
  }
};

// Eliminar un tipo de dispositivo
export const deleteDeviceType = async (req, res) => {
  const { id } = req.params;
  try {
    // Verificar si hay dispositivos usando este tipo
    const devicesCount = await prisma.device.count({
      where: { deviceTypeId: Number(id) },
    });

    if (devicesCount > 0) {
      return res.status(400).json({
        error: `No se puede eliminar. Hay ${devicesCount} dispositivo(s) usando este tipo.`,
      });
    }

    await prisma.deviceType.delete({
      where: { id: Number(id) },
    });
    res.json({ message: "Tipo de dispositivo eliminado exitosamente" });
  } catch (error) {
    if (error.code === "P2025") {
      res.status(404).json({ error: "Tipo de dispositivo no encontrado" });
    } else {
      res.status(500).json({ error: error.message });
    }
    console.error("Error al eliminar el tipo de dispositivo:", error);
  }
};

// Obtener dispositivos por tipo
export const getDevicesByType = async (req, res) => {
  const { id } = req.params;
  const { status } = req.query;
  try {
    const where = { deviceTypeId: Number(id) };
    if (status) where.status = status;

    const devices = await prisma.device.findMany({
      where,
      include: {
        client: true,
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
    console.error("Error al obtener dispositivos por tipo:", error);
  }
};
