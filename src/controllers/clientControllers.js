import prisma from "../prismaClient.js";

// Crear un nuevo cliente
export const createClient = async (req, res) => {
  const { name, email, phone, address } = req.body;
  try {
    const client = await prisma.client.create({
      data: { name, email, phone, address },
    });
    res.status(201).json(client);
  } catch (error) {
    if (error.code === "P2002") {
      res.status(400).json({ error: "El email ya está registrado" });
    } else {
      res.status(400).json({ error: error.message });
    }
    console.error("Error al crear el cliente:", error);
  }
};

// Obtener todos los clientes
export const getClients = async (req, res) => {
  try {
    const clients = await prisma.client.findMany({
      include: {
        devices: {
          include: {
            deviceType: true,
          },
        },
        _count: {
          select: {
            devices: true,
            services: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    res.json(clients);
  } catch (error) {
    res.status(500).json({ error: error.message });
    console.error("Error al obtener los clientes:", error);
  }
};

// Obtener un cliente por ID
export const getClientById = async (req, res) => {
  const { id } = req.params;
  try {
    const client = await prisma.client.findUnique({
      where: { id: Number(id) },
      include: {
        devices: {
          include: {
            deviceType: true,
            services: {
              include: {
                service: true,
              },
            },
          },
        },
      },
    });
    if (!client) {
      return res.status(404).json({ error: "Cliente no encontrado" });
    }
    res.json(client);
  } catch (error) {
    res.status(500).json({ error: error.message });
    console.error("Error al obtener el cliente:", error);
  }
};

// Actualizar un cliente
export const updateClient = async (req, res) => {
  const { id } = req.params;
  const { name, email, phone, address } = req.body;
  try {
    const client = await prisma.client.update({
      where: { id: Number(id) },
      data: { name, email, phone, address },
    });
    res.json(client);
  } catch (error) {
    if (error.code === "P2025") {
      res.status(404).json({ error: "Cliente no encontrado" });
    } else if (error.code === "P2002") {
      res.status(400).json({ error: "El email ya está registrado" });
    } else {
      res.status(400).json({ error: error.message });
    }
    console.error("Error al actualizar el cliente:", error);
  }
};

// Eliminar un cliente
export const deleteClient = async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.client.delete({
      where: { id: Number(id) },
    });
    res.json({ message: "Cliente eliminado exitosamente" });
  } catch (error) {
    if (error.code === "P2025") {
      res.status(404).json({ error: "Cliente no encontrado" });
    } else {
      res.status(500).json({ error: error.message });
    }
    console.error("Error al eliminar el cliente:", error);
  }
};

// Buscar clientes por nombre o email
export const searchClients = async (req, res) => {
  const { query } = req.query;
  try {
    const clients = await prisma.client.findMany({
      where: {
        OR: [
          { name: { contains: query, mode: "insensitive" } },
          { email: { contains: query, mode: "insensitive" } },
        ],
      },
      include: {
        _count: {
          select: {
            devices: true,
          },
        },
      },
      take: 10,
    });
    res.json(clients);
  } catch (error) {
    res.status(500).json({ error: error.message });
    console.error("Error al buscar clientes:", error);
  }
};
