
import { Router } from "express";

import {
  crearVehiculo,
  obtenerVehiculos,
  obtenerVehiculoPorId,
  actualizarVehiculo,
  desactivarVehiculo
} from "./vehicles.controller.js";

import {
  crearVehiculoSchema,
  actualizarVehiculoSchema
} from "./vehicles.schemas.js";

import { validateBody } from "../../shared/middleware/validate-body.middleware.js";

const router = Router();

// POST /api/v1/vehiculos
router.post(
  "/",
  validateBody(crearVehiculoSchema),
  crearVehiculo
);

// GET /api/v1/vehiculos
router.get("/", obtenerVehiculos);

// GET /api/v1/vehiculos/:id
router.get("/:id", obtenerVehiculoPorId);

// PATCH /api/v1/vehiculos/:id
router.patch(
  "/:id",
  validateBody(actualizarVehiculoSchema),
  actualizarVehiculo
);

// DELETE /api/v1/vehiculos/:id
router.delete("/:id", desactivarVehiculo);

export default router;
