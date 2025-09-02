import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Iniciando seed de la base de datos...");

  console.log("📱 Creando tipos de dispositivos...");
  const deviceTypes = await Promise.all([
    prisma.deviceType.create({
      data: {
        name: "iPhone",
        description: "Teléfonos inteligentes Apple",
        category: "celular",
      },
    }),
    prisma.deviceType.create({
      data: {
        name: "Samsung Galaxy",
        description: "Teléfonos inteligentes Samsung",
        category: "celular",
      },
    }),
    prisma.deviceType.create({
      data: {
        name: "Laptop HP",
        description: "Computadoras portátiles HP",
        category: "computadora",
      },
    }),
    prisma.deviceType.create({
      data: {
        name: "Laptop Dell",
        description: "Computadoras portátiles Dell",
        category: "computadora",
      },
    }),
    prisma.deviceType.create({
      data: {
        name: "iPad",
        description: "Tablets Apple",
        category: "tablet",
      },
    }),
  ]);

  console.log("✅ Tipos de dispositivos creados:", deviceTypes.length);

  console.log("🔧 Creando servicios...");
  const services = await Promise.all([
    prisma.service.create({
      data: {
        name: "Cambio de pantalla",
        description: "Reemplazo de pantalla rota",
        price: 150.0,
        duration: 60,
        category: "REPAIR",
      },
    }),
    prisma.service.create({
      data: {
        name: "Cambio de batería",
        description: "Reemplazo de batería defectuosa",
        price: 80.0,
        duration: 45,
        category: "REPAIR",
      },
    }),
    prisma.service.create({
      data: {
        name: "Limpieza interna",
        description: "Limpieza de polvo y suciedad interna",
        price: 30.0,
        duration: 30,
        category: "CLEANING",
      },
    }),
    prisma.service.create({
      data: {
        name: "Instalación de software",
        description: "Instalación y configuración de programas",
        price: 25.0,
        duration: 20,
        category: "SOFTWARE",
      },
    }),
    prisma.service.create({
      data: {
        name: "Diagnóstico general",
        description: "Análisis completo del dispositivo",
        price: 15.0,
        duration: 15,
        category: "DIAGNOSTIC",
      },
    }),
    prisma.service.create({
      data: {
        name: "Actualización de RAM",
        description: "Instalación de memoria RAM adicional",
        price: 120.0,
        duration: 90,
        category: "UPGRADE",
      },
    }),
  ]);

  console.log("✅ Servicios creados:", services.length);

  console.log("👨‍🔧 Creando técnicos...");
  const technicians = await Promise.all([
    prisma.technician.create({
      data: {
        name: "Carlos Rodríguez",
        email: "carlos.rodriguez@taller.com",
        phone: "+1-555-0101",
        specialty: "Reparación de celulares",
      },
    }),
    prisma.technician.create({
      data: {
        name: "María González",
        email: "maria.gonzalez@taller.com",
        phone: "+1-555-0102",
        specialty: "Reparación de computadoras",
      },
    }),
    prisma.technician.create({
      data: {
        name: "Juan Pérez",
        email: "juan.perez@taller.com",
        phone: "+1-555-0103",
        specialty: "Software y sistemas",
      },
    }),
  ]);

  console.log("✅ Técnicos creados:", technicians.length);

  // Crear clientes
  console.log("👥 Creando clientes...");
  const clients = await Promise.all([
    prisma.client.create({
      data: {
        name: "Ana Martínez",
        email: "ana.martinez@email.com",
        phone: "+1-555-0201",
        address: "Calle Principal 123, Ciudad",
      },
    }),
    prisma.client.create({
      data: {
        name: "Roberto Silva",
        email: "roberto.silva@email.com",
        phone: "+1-555-0202",
        address: "Avenida Central 456, Ciudad",
      },
    }),
    prisma.client.create({
      data: {
        name: "Laura Fernández",
        email: "laura.fernandez@email.com",
        phone: "+1-555-0203",
        address: "Plaza Mayor 789, Ciudad",
      },
    }),
  ]);

  console.log("✅ Clientes creados:", clients.length);

  // Crear dispositivos
  console.log("📱 Creando dispositivos...");
  const devices = await Promise.all([
    prisma.device.create({
      data: {
        brand: "Apple",
        model: "iPhone 12",
        serialNumber: "IP12-001-2024",
        problem: "Pantalla rota",
        notes: "Cliente reporta que se cayó al suelo",
        clientId: clients[0].id,
        deviceTypeId: deviceTypes[0].id,
      },
    }),
    prisma.device.create({
      data: {
        brand: "Samsung",
        model: "Galaxy S21",
        serialNumber: "GS21-002-2024",
        problem: "Batería no carga",
        notes: "Batería se agota muy rápido",
        clientId: clients[1].id,
        deviceTypeId: deviceTypes[1].id,
      },
    }),
    prisma.device.create({
      data: {
        brand: "HP",
        model: "Pavilion 15",
        serialNumber: "HP15-003-2024",
        problem: "Lento y con mucho polvo",
        notes: "Necesita limpieza y optimización",
        clientId: clients[2].id,
        deviceTypeId: deviceTypes[2].id,
      },
    }),
  ]);

  console.log("✅ Dispositivos creados:", devices.length);

  // Crear órdenes de trabajo
  console.log("📋 Creando órdenes de trabajo...");
  const workOrders = await Promise.all([
    prisma.workOrder.create({
      data: {
        orderNumber: `WO-${Date.now()}-001`,
        deviceId: devices[0].id,
        technicianId: technicians[0].id,
        priority: "HIGH",
        estimatedCost: 150.0,
        notes: "Cliente necesita el teléfono para trabajo",
        status: "IN_PROGRESS",
      },
    }),
    prisma.workOrder.create({
      data: {
        orderNumber: `WO-${Date.now()}-002`,
        deviceId: devices[1].id,
        technicianId: technicians[0].id,
        priority: "MEDIUM",
        estimatedCost: 80.0,
        notes: "Cambio de batería estándar",
        status: "PENDING",
      },
    }),
    prisma.workOrder.create({
      data: {
        orderNumber: `WO-${Date.now()}-003`,
        deviceId: devices[2].id,
        technicianId: technicians[1].id,
        priority: "LOW",
        estimatedCost: 30.0,
        notes: "Limpieza y mantenimiento preventivo",
        status: "ASSIGNED",
      },
    }),
  ]);

  console.log("✅ Órdenes de trabajo creadas:", workOrders.length);

  // Aplicar algunos servicios a dispositivos
  console.log("🔧 Aplicando servicios a dispositivos...");
  const deviceServices = await Promise.all([
    prisma.deviceService.create({
      data: {
        deviceId: devices[0].id,
        serviceId: services[0].id, // Cambio de pantalla
        notes: "Pantalla original Apple",
        cost: 150.0,
      },
    }),
    prisma.deviceService.create({
      data: {
        deviceId: devices[1].id,
        serviceId: services[1].id, // Cambio de batería
        notes: "Batería Samsung original",
        cost: 80.0,
      },
    }),
    prisma.deviceService.create({
      data: {
        deviceId: devices[2].id,
        serviceId: services[2].id, // Limpieza interna
        notes: "Limpieza completa del sistema",
        cost: 30.0,
      },
    }),
  ]);

  console.log("✅ Servicios aplicados:", deviceServices.length);

  console.log("🎉 Seed completado exitosamente!");
  console.log("📊 Resumen:");
  console.log(`   - ${deviceTypes.length} tipos de dispositivos`);
  console.log(`   - ${services.length} servicios`);
  console.log(`   - ${technicians.length} técnicos`);
  console.log(`   - ${clients.length} clientes`);
  console.log(`   - ${devices.length} dispositivos`);
  console.log(`   - ${workOrders.length} órdenes de trabajo`);
  console.log(`   - ${deviceServices.length} servicios aplicados`);
}

main()
  .catch((e) => {
    console.error("❌ Error durante el seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
