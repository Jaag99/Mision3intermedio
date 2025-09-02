# 🛠️ API de Servicio de Mantenimiento de Equipos

API REST completa para gestionar un servicio de mantenimiento y reparación de equipos celulares y computación, construida con Node.js, Express y Prisma.

## 🚀 Características

- **Gestión de Clientes**: Registro y seguimiento de clientes
- **Gestión de Dispositivos**: Control de equipos ingresados para reparación
- **Tipos de Dispositivos**: Categorización de equipos (celulares, computadoras, tablets)
- **Servicios**: Catálogo de servicios de mantenimiento y reparación
- **Órdenes de Trabajo**: Seguimiento completo del proceso de reparación
- **Técnicos**: Gestión del personal técnico
- **Estadísticas**: Reportes y métricas del negocio
- **API REST**: Endpoints completos para todas las funcionalidades

## 📋 Requisitos Previos

- Node.js (versión 16 o superior)
- PostgreSQL
- npm o yarn

## 🛠️ Instalación

1. **Clonar el repositorio**

   ```bash
   git clone <url-del-repositorio>
   cd maintenance-service-api
   ```

2. **Instalar dependencias**

   ```bash
   npm install
   ```

3. **Configurar variables de entorno**

   ```bash
   cp env.example .env
   ```

   Editar el archivo `.env` con tu configuración:

   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/maintenance_db"
   PORT=3001
   NODE_ENV=development
   ```

4. **Configurar la base de datos**

   ```bash
   # Generar el cliente de Prisma
   npm run db:generate

   # Crear las tablas en la base de datos
   npm run db:push

   # Poblar con datos de ejemplo
   npm run db:seed
   ```

5. **Iniciar el servidor**

   ```bash
   # Modo desarrollo (con auto-reload)
   npm run dev

   # Modo producción
   npm start
   ```

## 📚 Endpoints de la API

### 👥 Clientes

- `POST /api/clients` - Crear cliente
- `GET /api/clients` - Obtener todos los clientes
- `GET /api/clients/:id` - Obtener cliente por ID
- `PUT /api/clients/:id` - Actualizar cliente
- `DELETE /api/clients/:id` - Eliminar cliente
- `GET /api/clients/search?query=...` - Buscar clientes

### 📱 Dispositivos

- `POST /api/devices` - Crear dispositivo
- `GET /api/devices` - Obtener todos los dispositivos
- `GET /api/devices/:id` - Obtener dispositivo por ID
- `PUT /api/devices/:id` - Actualizar dispositivo
- `DELETE /api/devices/:id` - Eliminar dispositivo
- `GET /api/devices/search?query=...` - Buscar dispositivos
- `GET /api/devices/stats` - Estadísticas de dispositivos

### 🔧 Tipos de Dispositivos

- `POST /api/device-types` - Crear tipo de dispositivo
- `GET /api/device-types` - Obtener todos los tipos
- `GET /api/device-types/:id` - Obtener tipo por ID
- `PUT /api/device-types/:id` - Actualizar tipo
- `DELETE /api/device-types/:id` - Eliminar tipo
- `GET /api/device-types/:id/devices` - Dispositivos por tipo

### 📋 Órdenes de Trabajo

- `POST /api/work-orders` - Crear orden de trabajo
- `GET /api/work-orders` - Obtener todas las órdenes
- `GET /api/work-orders/:id` - Obtener orden por ID
- `PUT /api/work-orders/:id` - Actualizar orden
- `DELETE /api/work-orders/:id` - Eliminar orden
- `PATCH /api/work-orders/:id/assign` - Asignar técnico
- `GET /api/work-orders/stats` - Estadísticas de órdenes

### 🛠️ Servicios

- `POST /api/services` - Crear servicio
- `GET /api/services` - Obtener todos los servicios
- `GET /api/services/:id` - Obtener servicio por ID
- `PUT /api/services/:id` - Actualizar servicio
- `DELETE /api/services/:id` - Eliminar servicio
- `GET /api/services/stats` - Estadísticas de servicios
- `POST /api/device-services` - Aplicar servicio a dispositivo
- `GET /api/devices/:deviceId/services` - Servicios de un dispositivo

### 👨‍🔧 Técnicos

- `POST /api/technicians` - Crear técnico
- `GET /api/technicians` - Obtener todos los técnicos
- `GET /api/technicians/:id` - Obtener técnico por ID
- `PUT /api/technicians/:id` - Actualizar técnico
- `DELETE /api/technicians/:id` - Eliminar técnico
- `GET /api/technicians/:id/work-orders` - Órdenes de un técnico
- `GET /api/technicians/:id/stats` - Estadísticas de un técnico

## 🗄️ Estructura de la Base de Datos

### Modelos Principales

#### Client

- `id` - Identificador único
- `name` - Nombre del cliente
- `email` - Email único
- `phone` - Teléfono
- `address` - Dirección (opcional)
- `createdAt` - Fecha de creación
- `updatedAt` - Fecha de actualización

#### Device

- `id` - Identificador único
- `brand` - Marca del dispositivo
- `model` - Modelo del dispositivo
- `serialNumber` - Número de serie (único)
- `problem` - Descripción del problema
- `status` - Estado del dispositivo (PENDING, IN_PROGRESS, COMPLETED, etc.)
- `notes` - Notas adicionales
- `clientId` - Referencia al cliente
- `deviceTypeId` - Referencia al tipo de dispositivo

#### WorkOrder

- `id` - Identificador único
- `orderNumber` - Número de orden único
- `status` - Estado de la orden
- `priority` - Prioridad (LOW, MEDIUM, HIGH, URGENT)
- `estimatedCost` - Costo estimado
- `finalCost` - Costo final
- `startDate` - Fecha de inicio
- `endDate` - Fecha de finalización
- `deviceId` - Referencia al dispositivo
- `technicianId` - Referencia al técnico

#### Service

- `id` - Identificador único
- `name` - Nombre del servicio
- `description` - Descripción
- `price` - Precio base
- `duration` - Duración estimada en minutos
- `category` - Categoría del servicio

#### Technician

- `id` - Identificador único
- `name` - Nombre del técnico
- `email` - Email único
- `phone` - Teléfono
- `specialty` - Especialidad
- `isActive` - Estado activo/inactivo

## 🚀 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Servidor con auto-reload

# Producción
npm start            # Servidor de producción

# Base de datos
npm run db:generate  # Generar cliente Prisma
npm run db:push      # Sincronizar esquema con BD
npm run db:migrate   # Ejecutar migraciones
npm run db:seed      # Poblar con datos de ejemplo
npm run db:studio    # Abrir Prisma Studio
npm run db:reset     # Resetear base de datos
```

## 📊 Estados y Enums

### Estados de Dispositivo

- `PENDING` - Pendiente
- `IN_PROGRESS` - En progreso
- `COMPLETED` - Completado
- `CANCELLED` - Cancelado
- `READY_FOR_PICKUP` - Listo para recoger

### Estados de Orden de Trabajo

- `PENDING` - Pendiente
- `ASSIGNED` - Asignada
- `IN_PROGRESS` - En progreso
- `COMPLETED` - Completada
- `CANCELLED` - Cancelada
- `READY_FOR_PICKUP` - Lista para recoger

### Categorías de Servicio

- `REPAIR` - Reparación
- `MAINTENANCE` - Mantenimiento
- `UPGRADE` - Actualización
- `DIAGNOSTIC` - Diagnóstico
- `CLEANING` - Limpieza
- `SOFTWARE` - Software
- `HARDWARE` - Hardware

### Prioridades

- `LOW` - Baja
- `MEDIUM` - Media
- `HIGH` - Alta
- `URGENT` - Urgente

## 🔧 Configuración de Desarrollo

### Prisma Studio

Para visualizar y editar datos directamente:

```bash
npm run db:studio
```

### Migraciones

Para cambios en el esquema:

```bash
npm run db:migrate
```

### Seed de Datos

Para poblar la base de datos con datos de ejemplo:

```bash
npm run db:seed
```

## 📝 Ejemplos de Uso

### Crear un Cliente

```bash
curl -X POST http://localhost:3001/api/clients \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Juan Pérez",
    "email": "juan@email.com",
    "phone": "+1-555-0123",
    "address": "Calle 123, Ciudad"
  }'
```

### Crear un Dispositivo

```bash
curl -X POST http://localhost:3001/api/devices \
  -H "Content-Type: application/json" \
  -d '{
    "brand": "Apple",
    "model": "iPhone 13",
    "serialNumber": "IP13-001-2024",
    "problem": "Pantalla rota",
    "clientId": 1,
    "deviceTypeId": 1
  }'
```

### Crear una Orden de Trabajo

```bash
curl -X POST http://localhost:3001/api/work-orders \
  -H "Content-Type: application/json" \
  -d '{
    "deviceId": 1,
    "technicianId": 1,
    "priority": "HIGH",
    "estimatedCost": 150.00,
    "notes": "Cliente necesita el teléfono urgentemente"
  }'
```

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia ISC.

## 🆘 Soporte

Si tienes alguna pregunta o problema, por favor abre un issue en el repositorio.

---

**Desarrollado con ❤️ para servicios de mantenimiento de equipos**

