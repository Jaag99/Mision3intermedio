import prisma from "../prismaClient.js";

// Crear un nuevo servicio
export const createService = async (req, res) => {
  const { name, description, price, duration, category } = req.body;
  try {
    const service = await prisma.service.create({
      data: {
        name,
        description,
        price: Number(price),
        duration: duration ? Number(duration) : null,
        category,
      },
    });
    res.status(201).json(service);
  } catch (error) {
    res.status(400).json({ error: error.message });
    console.error("Error al crear el servicio:", error);
  }
};

// Obtener todos los servicios
export const getServices = async (req, res) => {
  const { category } = req.query;
  try {
    const where = {};
    if (category) where.category = category;

    const services = await prisma.service.findMany({
      where,
      include: {
        _count: {
          select: {
            deviceServices: true,
          },
        },
      },
      orderBy: {
        name: "asc",
      },
    });
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: error.message });
    console.error("Error al obtener los servicios:", error);
  }
};

// Obtener un servicio por ID
export const getServiceById = async (req, res) => {
  const { id } = req.params;
  try {
    const service = await prisma.service.findUnique({
      where: { id: Number(id) },
      include: {
        deviceServices: {
          include: {
            device: {
              include: {
                client: true,
              },
            },
          },
        },
      },
    });
    if (!service) {
      return res.status(404).json({ error: "Servicio no encontrado" });
    }
    res.json(service);
  } catch (error) {
    res.status(500).json({ error: error.message });
    console.error("Error al obtener el servicio:", error);
  }
};

// Actualizar un servicio
export const updateService = async (req, res) => {
  const { id } = req.params;
  const { name, description, price, duration, category } = req.body;
  try {
    const service = await prisma.service.update({
      where: { id: Number(id) },
      data: {
        name,
        description,
        price: Number(price),
        duration: duration ? Number(duration) : null,
        category,
      },
    });
    res.json(service);
  } catch (error) {
    if (error.code === "P2025") {
      res.status(404).json({ error: "Servicio no encontrado" });
    } else {
      res.status(400).json({ error: error.message });
    }
    console.error("Error al actualizar el servicio:", error);
  }
};

// Eliminar un servicio
export const deleteService = async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.service.delete({
      where: { id: Number(id) },
    });
    res.json({ message: "Servicio eliminado exitosamente" });
  } catch (error) {
    if (error.code === "P2025") {
      res.status(404).json({ error: "Servicio no encontrado" });
    } else {
      res.status(500).json({ error: error.message });
    }
    console.error("Error al eliminar el servicio:", error);
  }
};

// Aplicar un servicio a un dispositivo
export const applyServiceToDevice = async (req, res) => {
  const { deviceId, serviceId, notes, cost } = req.body;
  try {
    const deviceService = await prisma.deviceService.create({
      data: {
        deviceId: Number(deviceId),
        serviceId: Number(serviceId),
        notes,
        cost: Number(cost),
      },
      include: {
        device: {
          include: {
            client: true,
            deviceType: true,
          },
        },
        service: true,
      },
    });
    res.status(201).json(deviceService);
  } catch (error) {
    res.status(400).json({ error: error.message });
    console.error("Error al aplicar servicio al dispositivo:", error);
  }
};

// Obtener servicios aplicados a un dispositivo
export const getDeviceServices = async (req, res) => {
  const { deviceId } = req.params;
  try {
    const deviceServices = await prisma.deviceService.findMany({
      where: { deviceId: Number(deviceId) },
      include: {
        service: true,
      },
      orderBy: {
        appliedAt: "desc",
      },
    });
    res.json(deviceServices);
  } catch (error) {
    res.status(500).json({ error: error.message });
    console.error("Error al obtener servicios del dispositivo:", error);
  }
};

// Obtener estadísticas de servicios
export const getServiceStats = async (req, res) => {
  try {
    const stats = await prisma.service.groupBy({
      by: ["category"],
      _count: {
        category: true,
      },
      _sum: {
        price: true,
      },
    });

    const totalServices = await prisma.service.count();
    const totalRevenue = await prisma.deviceService.aggregate({
      _sum: {
        cost: true,
      },
    });

    const mostUsedServices = await prisma.service.findMany({
      include: {
        _count: {
          select: {
            deviceServices: true,
          },
        },
      },
      orderBy: {
        deviceServices: {
          _count: "desc",
        },
      },
      take: 5,
    });

    res.json({
      totalServices,
      totalRevenue: totalRevenue._sum.cost || 0,
      categoryBreakdown: stats,
      mostUsedServices,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
    console.error("Error al obtener estadísticas de servicios:", error);
  }
};
