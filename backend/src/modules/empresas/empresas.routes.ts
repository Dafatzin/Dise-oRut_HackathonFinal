
import { Router } from "express";

import {
  crearEmpresa,
  obtenerEmpresas,
  obtenerEmpresaPorId,
  actualizarEmpresa,
  desactivarEmpresa
} from "./empresas.controller.js";

import {
  crearEmpresaSchema,
  actualizarEmpresaSchema
} from "./empresas.schemas.js";

import { validateBody } from "../../shared/middleware/validate-body.middleware.js";

const router = Router();

// POST /api/v1/empresas
router.post(
  "/",
  validateBody(crearEmpresaSchema),
  crearEmpresa
);

// GET /api/v1/empresas
router.get("/", obtenerEmpresas);

// GET /api/v1/empresas/:id
router.get("/:id", obtenerEmpresaPorId);

// PATCH /api/v1/empresas/:id
router.patch(
  "/:id",
  validateBody(actualizarEmpresaSchema),
  actualizarEmpresa
);

// DELETE /api/v1/empresas/:id
router.delete("/:id", desactivarEmpresa);

export default router;
