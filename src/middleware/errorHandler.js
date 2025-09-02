export const errorHandler = (err, req, res, next) => {
  console.error("Error:", err);

  if (err.code === "P2002") {
    return res.status(400).json({
      error: "Conflicto de datos únicos",
      message: "Ya existe un registro con estos datos únicos",
    });
  }

  if (err.code === "P2025") {
    return res.status(404).json({
      error: "Registro no encontrado",
      message: "El registro solicitado no existe",
    });
  }

  if (err.code === "P2003") {
    return res.status(400).json({
      error: "Error de referencia",
      message:
        "No se puede eliminar este registro porque está siendo usado por otros",
    });
  }

  if (err.name === "ValidationError") {
    return res.status(400).json({
      error: "Error de validación",
      message: err.message,
    });
  }

  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      error: "JSON inválido",
      message: "El cuerpo de la petición contiene JSON inválido",
    });
  }

  res.status(err.status || 500).json({
    error: "Error interno del servidor",
    message:
      process.env.NODE_ENV === "development" ? err.message : "Algo salió mal",
  });
};

export const notFoundHandler = (req, res) => {
  res.status(404).json({
    error: "Ruta no encontrada",
    message: `La ruta ${req.method} ${req.originalUrl} no existe`,
    availableEndpoints: {
      clients: "/api/clients",
      devices: "/api/devices",
      deviceTypes: "/api/device-types",
      workOrders: "/api/work-orders",
      services: "/api/services",
      technicians: "/api/technicians",
    },
  });
};
