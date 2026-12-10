
import express from "express";
import cors from "cors";

import healthRoutes from "./modules/health/health.routes.js";
import empresasRoutes from "./modules/empresas/empresas.routes.js";
import vehiclesRoutes from "./modules/vehicles/vehicles.routes.js";

import { AppError } from "./shared/errors/app-error.js";
import { errorHandler } from "./shared/middleware/error-handler.middleware.js";

const app = express();

// Middlewares generales
app.use(cors());
app.use(express.json());

// Rutas de la API
app.use("/api/v1/health", healthRoutes);
app.use("/api/v1/empresas", empresasRoutes);
app.use("/api/v1/vehiculos", vehiclesRoutes);

// Ruta no encontrada
app.use((req, _res, next) => {
  next(
    new AppError(
      `La ruta ${req.method} ${req.originalUrl} no existe.`,
      404,
      "ROUTE_NOT_FOUND"
    )
  );
});

// Middleware de errores: siempre al final
app.use(errorHandler);

export default app;
