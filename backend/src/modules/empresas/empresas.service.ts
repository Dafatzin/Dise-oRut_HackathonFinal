
import { empresasRepository } from "./empresas.repository.js";

import type {
  CrearEmpresaDTO,
  ActualizarEmpresaDTO
} from "./empresas.schemas.js";

import { AppError } from "../../shared/errors/app-error.js";

export class EmpresasService {

  // Registrar una empresa
  async crear(data: CrearEmpresaDTO) {

    // Comprobar si ya existe el RFC
    if (data.rfc) {
      const empresaExistente =
        await empresasRepository.obtenerPorRFC(data.rfc);

      if (empresaExistente) {
        throw new AppError(
          "Ya existe una empresa registrada con ese RFC.",
          409,
          "RFC_DUPLICADO"
        );
      }
    }

    return empresasRepository.crear(data);
  }

  // Consultar todas las empresas
  async obtenerTodas() {
    return empresasRepository.obtenerTodas();
  }

  // Consultar empresa por UUID
  async obtenerPorId(id: string) {

    const empresa = await empresasRepository.obtenerPorId(id);

    if (!empresa) {
      throw new AppError(
        "No se encontró la empresa solicitada.",
        404,
        "EMPRESA_NO_ENCONTRADA"
      );
    }

    return empresa;
  }

  // Actualizar una empresa
  async actualizar(
    id: string,
    data: ActualizarEmpresaDTO
  ) {

    const empresa = await this.obtenerPorId(id);

    if (!empresa.activo) {
      throw new AppError(
        "No se puede modificar una empresa inactiva.",
        409,
        "EMPRESA_INACTIVA"
      );
    }

    // Comprobar RFC solamente si se está modificando
    if (data.rfc && data.rfc !== empresa.rfc) {

      const empresaExistente =
        await empresasRepository.obtenerPorRFC(data.rfc);

      if (empresaExistente) {
        throw new AppError(
          "El RFC ya pertenece a otra empresa.",
          409,
          "RFC_DUPLICADO"
        );
      }
    }

    return empresasRepository.actualizar(id, data);
  }

  // Desactivar una empresa
  async desactivar(id: string) {

    const empresa = await this.obtenerPorId(id);

    if (!empresa.activo) {
      throw new AppError(
        "La empresa ya se encuentra inactiva.",
        409,
        "EMPRESA_INACTIVA"
      );
    }

    // Verificar vehículos relacionados
    const vehiculosActivos =
      await empresasRepository.contarVehiculosActivosRelacionados(id);

    if (vehiculosActivos > 0) {
      throw new AppError(
        "No se puede desactivar la empresa porque tiene vehículos activos asociados.",
        409,
        "EMPRESA_CON_VEHICULOS_ACTIVOS"
      );
    }

    return empresasRepository.desactivar(id);
  }
}

// Instancia reutilizable
export const empresasService = new EmpresasService();
