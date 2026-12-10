
import type { RequestHandler } from "express";

import { empresasService } from "./empresas.service.js";
import { AppError } from "../../shared/errors/app-error.js";

import type {
  CrearEmpresaDTO,
  ActualizarEmpresaDTO
} from "./empresas.schemas.js";

function obtenerIdParametro(
  parametro: string | string[] | undefined
): string {

  if (
    typeof parametro !== "string" ||
    parametro.trim().length === 0
  ) {
    throw new AppError(
      "El identificador de empresa no es válido.",
      400,
      "ID_INVALIDO"
    );
  }

  return parametro;
}

// POST: registrar empresa
export const crearEmpresa: RequestHandler = async (req, res) => {

  const empresa = await empresasService.crear(
    req.body as CrearEmpresaDTO
  );

  res.status(201).json({
    status: "success",
    message: "Empresa registrada correctamente.",
    data: empresa
  });
};

// GET: consultar todas las empresas
export const obtenerEmpresas: RequestHandler = async (_req, res) => {

  const empresas = await empresasService.obtenerTodas();

  res.status(200).json({
    status: "success",
    data: empresas
  });
};

// GET: consultar una empresa por ID
export const obtenerEmpresaPorId: RequestHandler = async (req, res) => {

  const id = obtenerIdParametro(req.params.id);
  
  const empresa = await empresasService.obtenerPorId(id);

  res.status(200).json({
    status: "success",
    data: empresa
  });
};

// PATCH: actualizar empresa
export const actualizarEmpresa: RequestHandler = async (req, res) => {

  const id = obtenerIdParametro(req.params.id);

  const empresa = await empresasService.actualizar(
    id,
    req.body as ActualizarEmpresaDTO
  );

  res.status(200).json({
    status: "success",
    message: "Empresa actualizada correctamente.",
    data: empresa
  });
};

// DELETE: desactivar empresa
export const desactivarEmpresa: RequestHandler = async (req, res) => {

  const id = obtenerIdParametro(req.params.id);

  await empresasService.desactivar(id);

  res.status(200).json({
    status: "success",
    message: "Empresa desactivada correctamente."
  });
};
