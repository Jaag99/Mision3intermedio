import prisma, { connect } from "../prismaClient.js";

// Crear una nueva orden de trabajo
export const createWorkOrder = async (req, res) => {
  const { deviceId, technicianId, priority, estimatedCost, notes } = req.body;

  console.log(req.body)

  try {
    // Generar número de orden único
    const orderNumber = `WO-${Date.now()}-${Math.floor(Math.random() * 1000)}`;



    // primero creamos el cliente y obtenermos el Id
    // contiuamos con la orden

    const workOrder = await prisma.workOrder.create({
      data: {
        orderNumber,
        // deviceId: Number(deviceId),
        // technicianId: technicianId ? Number(technicianId) : null,
        priority: priority || "MEDIUM",
        estimatedCost: estimatedCost ? Number(estimatedCost) : null,
        notes,
        startDate: new Date(),
        device: {
          connect: { id: 3 }
        },
        technician:{
          connect:{id:1}
        },

        client:{
          connect:{id:1}
        }
        
        
      },
      // include: {
      //   device: {
      //     include: {
      //       client: true,
      //       deviceType: true,
      //     },
      //   },
      //   technician: true,
      // },
    });

    // Actualizar el estado del dispositivo
    // await prisma.device.update({
    //   where: { id: Number(deviceId) },
    //   data: { status: "IN_PROGRESS" },
    // });

    res.status(201).json(workOrder);
  } catch (error) {
    res.status(400).json({ error: error.message });
    console.error("Error al crear la orden de trabajo:", error);
  }
};

// Obtener todas las órdenes de trabajo
export const getWorkOrders = async (req, res) => {
  const { status, technicianId, priority } = req.query;
  try {
    const where = {};

    if (status) where.status = status;
    if (technicianId) where.technicianId = Number(technicianId);
    if (priority) where.priority = priority;

    const workOrders = await prisma.workOrder.findMany({
      where,
      include: {
        device: {
          include: {
            client: true,
            deviceType: true,
          },
        },
        technician: true,
        payments: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    res.json(workOrders);
  } catch (error) {
    res.status(500).json({ error: error.message });
    console.error("Error al obtener las órdenes de trabajo:", error);
  }
};

// Obtener una orden de trabajo por ID
export const getWorkOrderById = async (req, res) => {
  const { id } = req.params;
  try {
    const workOrder = await prisma.workOrder.findUnique({
      where: { id: Number(id) },
      include: {
        device: {
          include: {
            client: true,
            deviceType: true,
            services: {
              include: {
                service: true,
              },
            },
          },
        },
        technician: true,
        payments: true,
      },
    });
    if (!workOrder) {
      return res.status(404).json({ error: "Orden de trabajo no encontrada" });
    }
    res.json(workOrder);
  } catch (error) {
    res.status(500).json({ error: error.message });
    console.error("Error al obtener la orden de trabajo:", error);
  }
};

// Actualizar una orden de trabajo
export const updateWorkOrder = async (req, res) => {
  const { id } = req.params;
  const {
    status,
    priority,
    estimatedCost,
    finalCost,
    startDate,
    endDate,
    notes,
    technicianId,
  } = req.body;

  try {
    const workOrder = await prisma.workOrder.update({
      where: { id: Number(id) },
      data: {
        status,
        priority,
        estimatedCost: estimatedCost ? Number(estimatedCost) : undefined,
        finalCost: finalCost ? Number(finalCost) : undefined,
        startDate: startDate ? new Date(startDate) : undefined,
        endDate: endDate ? new Date(endDate) : undefined,
        notes,
        technicianId: technicianId ? Number(technicianId) : undefined,
      },
      include: {
        device: {
          include: {
            client: true,
            deviceType: true,
          },
        },
        technician: true,
      },
    });

    // Actualizar el estado del dispositivo si la orden está completada
    if (status === "COMPLETED" || status === "READY_FOR_PICKUP") {
      await prisma.device.update({
        where: { id: workOrder.deviceId },
        data: { status: "READY_FOR_PICKUP" },
      });
    } else if (status === "CANCELLED") {
      await prisma.device.update({
        where: { id: workOrder.deviceId },
        data: { status: "PENDING" },
      });
    }

    res.json(workOrder);
  } catch (error) {
    if (error.code === "P2025") {
      res.status(404).json({ error: "Orden de trabajo no encontrada" });
    } else {
      res.status(400).json({ error: error.message });
    }
    console.error("Error al actualizar la orden de trabajo:", error);
  }
};

// Eliminar una orden de trabajo
export const deleteWorkOrder = async (req, res) => {
  const { id } = req.params;
  try {
    const workOrder = await prisma.workOrder.findUnique({
      where: { id: Number(id) },
    });

    if (!workOrder) {
      return res.status(404).json({ error: "Orden de trabajo no encontrada" });
    }

    await prisma.workOrder.delete({
      where: { id: Number(id) },
    });

    // Restaurar el estado del dispositivo
    await prisma.device.update({
      where: { id: workOrder.deviceId },
      data: { status: "PENDING" },
    });

    res.json({ message: "Orden de trabajo eliminada exitosamente" });
  } catch (error) {
    res.status(500).json({ error: error.message });
    console.error("Error al eliminar la orden de trabajo:", error);
  }
};

// Asignar técnico a una orden de trabajo
export const assignTechnician = async (req, res) => {
  const { id } = req.params;
  const { technicianId } = req.body;

  try {
    const workOrder = await prisma.workOrder.update({
      where: { id: Number(id) },
      data: {
        technicianId: Number(technicianId),
        status: "ASSIGNED",
      },
      include: {
        device: {
          include: {
            client: true,
            deviceType: true,
          },
        },
        technician: true,
      },
    });

    res.json(workOrder);
  } catch (error) {
    if (error.code === "P2025") {
      res.status(404).json({ error: "Orden de trabajo no encontrada" });
    } else {
      res.status(400).json({ error: error.message });
    }
    console.error("Error al asignar técnico:", error);
  }
};

// Obtener estadísticas de órdenes de trabajo
export const getWorkOrderStats = async (req, res) => {
  try {
    const stats = await prisma.workOrder.groupBy({
      by: ["status"],
      _count: {
        status: true,
      },
    });

    const totalWorkOrders = await prisma.workOrder.count();
    const completedWorkOrders = await prisma.workOrder.count({
      where: { status: "COMPLETED" },
    });

    const totalRevenue = await prisma.workOrder.aggregate({
      where: { status: "COMPLETED" },
      _sum: {
        finalCost: true,
      },
    });

    res.json({
      totalWorkOrders,
      completedWorkOrders,
      totalRevenue: totalRevenue._sum.finalCost || 0,
      statusBreakdown: stats,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
    console.error("Error al obtener estadísticas:", error);
  }
};
