import prisma from "../prismaClient.js";

// Crear un nuevo técnico
export const createTechnician = async (req, res) => {
  const { name, email, phone, specialty } = req.body;
  try {
    const technician = await prisma.technician.create({
      data: { name, email, phone, specialty },
    });
    res.status(201).json(technician);
  } catch (error) {
    if (error.code === "P2002") {
      res.status(400).json({ error: "El email ya está registrado" });
    } else {
      res.status(400).json({ error: error.message });
    }
    console.error("Error al crear el técnico:", error);
  }
};

// Obtener todos los técnicos
export const getTechnicians = async (req, res) => {
  const { isActive, specialty } = req.query;
  try {
    const where = {};
    if (isActive !== undefined) where.isActive = isActive === "true";
    if (specialty) where.specialty = specialty;

    const technicians = await prisma.technician.findMany({
      where,
      include: {
        _count: {
          select: {
            workOrders: true,
          },
        },
      },
      orderBy: {
        name: "asc",
      },
    });
    res.json(technicians);
  } catch (error) {
    res.status(500).json({ error: error.message });
    console.error("Error al obtener los técnicos:", error);
  }
};

// Obtener un técnico por ID
export const getTechnicianById = async (req, res) => {
  const { id } = req.params;
  try {
    const technician = await prisma.technician.findUnique({
      where: { id: Number(id) },
      include: {
        workOrders: {
          include: {
            device: {
              include: {
                client: true,
                deviceType: true,
              },
            },
          },
          orderBy: {
            createdAt: "desc",
          },
        },
      },
    });
    if (!technician) {
      return res.status(404).json({ error: "Técnico no encontrado" });
    }
    res.json(technician);
  } catch (error) {
    res.status(500).json({ error: error.message });
    console.error("Error al obtener el técnico:", error);
  }
};

// Actualizar un técnico
export const updateTechnician = async (req, res) => {
  const { id } = req.params;
  const { name, email, phone, specialty, isActive } = req.body;
  try {
    const technician = await prisma.technician.update({
      where: { id: Number(id) },
      data: { name, email, phone, specialty, isActive },
    });
    res.json(technician);
  } catch (error) {
    if (error.code === "P2025") {
      res.status(404).json({ error: "Técnico no encontrado" });
    } else if (error.code === "P2002") {
      res.status(400).json({ error: "El email ya está registrado" });
    } else {
      res.status(400).json({ error: error.message });
    }
    console.error("Error al actualizar el técnico:", error);
  }
};

// Eliminar un técnico
export const deleteTechnician = async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.technician.delete({
      where: { id: Number(id) },
    });
    res.json({ message: "Técnico eliminado exitosamente" });
  } catch (error) {
    if (error.code === "P2025") {
      res.status(404).json({ error: "Técnico no encontrado" });
    } else {
      res.status(500).json({ error: error.message });
    }
    console.error("Error al eliminar el técnico:", error);
  }
};

// Obtener órdenes de trabajo de un técnico
export const getTechnicianWorkOrders = async (req, res) => {
  const { id } = req.params;
  const { status } = req.query;
  try {
    const where = { technicianId: Number(id) };
    if (status) where.status = status;

    const workOrders = await prisma.workOrder.findMany({
      where,
      include: {
        device: {
          include: {
            client: true,
            deviceType: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    res.json(workOrders);
  } catch (error) {
    res.status(500).json({ error: error.message });
    console.error("Error al obtener órdenes de trabajo del técnico:", error);
  }
};

// Obtener estadísticas de un técnico
export const getTechnicianStats = async (req, res) => {
  const { id } = req.params;
  try {
    const technician = await prisma.technician.findUnique({
      where: { id: Number(id) },
      include: {
        _count: {
          select: {
            workOrders: true,
          },
        },
      },
    });

    if (!technician) {
      return res.status(404).json({ error: "Técnico no encontrado" });
    }

    const completedWorkOrders = await prisma.workOrder.count({
      where: {
        technicianId: Number(id),
        status: "COMPLETED",
      },
    });

    const totalRevenue = await prisma.workOrder.aggregate({
      where: {
        technicianId: Number(id),
        status: "COMPLETED",
      },
      _sum: {
        finalCost: true,
      },
    });

    const workOrdersByStatus = await prisma.workOrder.groupBy({
      by: ["status"],
      where: {
        technicianId: Number(id),
      },
      _count: {
        status: true,
      },
    });

    res.json({
      technician,
      completedWorkOrders,
      totalRevenue: totalRevenue._sum.finalCost || 0,
      workOrdersByStatus,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
    console.error("Error al obtener estadísticas del técnico:", error);
  }
};
