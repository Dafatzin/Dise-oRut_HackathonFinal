
import type { RequestHandler } from "express";

import { vehiculosService } from "./vehicles.service.js";

import type {
  CrearVehiculoDTO,
  ActualizarVehiculoDTO
} from "./vehicles.schemas.js";

import { AppError } from "../../shared/errors/app-error.js";

// Validar y obtener el identificador de la URL
function obtenerIdParametro(
  parametro: string | string[] | undefined
): string {

  if (
    typeof parametro !== "string" ||
    parametro.trim().length === 0
  ) {
    throw new AppError(
      "El identificador del vehículo no es válido.",
      400,
      "ID_INVALIDO"
    );
  }

  return parametro;
}

// POST: registrar vehículo
export const crearVehiculo: RequestHandler = async (req, res) => {

  const vehiculo = await vehiculosService.crear(
    req.body as CrearVehiculoDTO
  );

  res.status(201).json({
    status: "success",
    message: "Vehículo registrado correctamente.",
    data: vehiculo
  });
};

// GET: consultar todos los vehículos
export const obtenerVehiculos: RequestHandler = async (_req, res) => {

  const vehiculos = await vehiculosService.obtenerTodos();

  res.status(200).json({
    status: "success",
    data: vehiculos
  });
};

// GET: consultar vehículo por ID
export const obtenerVehiculoPorId: RequestHandler = async (req, res) => {

  const id = obtenerIdParametro(req.params.id);

  const vehiculo = await vehiculosService.obtenerPorId(id);

  res.status(200).json({
    status: "success",
    data: vehiculo
  });
};

// PATCH: actualizar vehículo
export const actualizarVehiculo: RequestHandler = async (req, res) => {

  const id = obtenerIdParametro(req.params.id);

  const vehiculo = await vehiculosService.actualizar(
    id,
    req.body as ActualizarVehiculoDTO
  );

  res.status(200).json({
    status: "success",
    message: "Vehículo actualizado correctamente.",
    data: vehiculo
  });
};

// DELETE: desactivar vehículo
export const desactivarVehiculo: RequestHandler = async (req, res) => {

  const id = obtenerIdParametro(req.params.id);

  await vehiculosService.desactivar(id);

  res.status(200).json({
    status: "success",
    message: "Vehículo desactivado correctamente."
  });
};
