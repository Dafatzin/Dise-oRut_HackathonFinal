
import { vehiculosRepository } from "./vehicles.repository.js";
import { empresasService } from "../empresas/empresas.service.js";

import type {
  CrearVehiculoDTO,
  ActualizarVehiculoDTO
} from "./vehicles.schemas.js";

import { AppError } from "../../shared/errors/app-error.js";

export class VehiculosService {

  // Comprobar que las empresas propietaria y operadora existan y estén activas
  private async validarEmpresas(
    propietariaId: string,
    operadoraId: string
  ): Promise<void> {

    const [propietaria, operadora] = await Promise.all([
      empresasService.obtenerPorId(propietariaId),
      empresasService.obtenerPorId(operadoraId)
    ]);

    if (!propietaria.activo) {
      throw new AppError(
        "La empresa propietaria está inactiva.",
        409,
        "EMPRESA_PROPIETARIA_INACTIVA"
      );
    }

    if (!operadora.activo) {
      throw new AppError(
        "La empresa operadora está inactiva.",
        409,
        "EMPRESA_OPERADORA_INACTIVA"
      );
    }
  }

  // Validar capacidades según el tipo de operación
  private validarCapacidades(
    tipoOperacion: CrearVehiculoDTO["tipoOperacion"],
    capacidadPasajeros: number | null,
    capacidadCargaKg: number | null
  ): void {

    if (
      tipoOperacion === "PASAJEROS" &&
      (!capacidadPasajeros || capacidadPasajeros <= 0)
    ) {
      throw new AppError(
        "Un vehículo de pasajeros debe tener una capacidad válida.",
        400,
        "CAPACIDAD_PASAJEROS_INVALIDA"
      );
    }

    if (tipoOperacion === "CARGA") {

      if (
        capacidadCargaKg === null ||
        capacidadCargaKg <= 0
      ) {
        throw new AppError(
          "Un vehículo de carga debe tener una capacidad válida en kg.",
          400,
          "CAPACIDAD_CARGA_INVALIDA"
        );
      }
    }
  }

  // Registrar vehículo
  async crear(data: CrearVehiculoDTO) {

    // Comprobar empresas
    await this.validarEmpresas(
      data.empresaPropietariaId,
      data.empresaOperadoraId
    );

    // Comprobar número económico
    const numeroExistente =
      await vehiculosRepository.obtenerPorNumeroEconomico(
        data.empresaPropietariaId,
        data.numeroEconomico
      );

    if (numeroExistente) {
      throw new AppError(
        "El número económico ya está registrado para esta empresa propietaria.",
        409,
        "NUMERO_ECONOMICO_DUPLICADO"
      );
    }

    // Comprobar placas
    if (data.placas) {
      const placasExistentes =
        await vehiculosRepository.obtenerPorPlacas(data.placas);

      if (placasExistentes) {
        throw new AppError(
          "Las placas ya están registradas en otro vehículo.",
          409,
          "PLACAS_DUPLICADAS"
        );
      }
    }

    // Verificar las capacidades
    this.validarCapacidades(
      data.tipoOperacion,
      data.capacidadPasajeros ?? null,
      data.capacidadCargaKg ?? null
    );

    return vehiculosRepository.crear(data);
  }

  // Consultar todos los vehículos
  async obtenerTodos() {
    return vehiculosRepository.obtenerTodos();
  }

  // Consultar vehículo por ID
  async obtenerPorId(id: string) {

    const vehiculo = await vehiculosRepository.obtenerPorId(id);

    if (!vehiculo) {
      throw new AppError(
        "No se encontró el vehículo solicitado.",
        404,
        "VEHICULO_NO_ENCONTRADO"
      );
    }

    return vehiculo;
  }

  // Actualizar vehículo
  async actualizar(
    id: string,
    data: ActualizarVehiculoDTO
  ) {

    const actual = await this.obtenerPorId(id);

    if (!actual.activo) {
      throw new AppError(
        "No se puede modificar un vehículo inactivo.",
        409,
        "VEHICULO_INACTIVO"
      );
    }

    // Obtener los valores finales después de la actualización
    const propietarioId =
      data.empresaPropietariaId ?? actual.empresaPropietariaId;

    const operadoraId =
      data.empresaOperadoraId ?? actual.empresaOperadoraId;

    const numeroEconomico =
      data.numeroEconomico ?? actual.numeroEconomico;

    const tipoOperacion =
      data.tipoOperacion ?? actual.tipoOperacion;

    const capacidadPasajeros =
      data.capacidadPasajeros !== undefined
        ? data.capacidadPasajeros
        : actual.capacidadPasajeros;

    const capacidadCargaKg =
      data.capacidadCargaKg !== undefined
        ? data.capacidadCargaKg
        : actual.capacidadCargaKg === null
          ? null
          : Number(actual.capacidadCargaKg);

    const placas =
      data.placas !== undefined
        ? data.placas
        : actual.placas;

    // Validar empresas finales
    await this.validarEmpresas(propietarioId, operadoraId);

    // Comprobar número económico
    const numeroExistente =
      await vehiculosRepository.obtenerPorNumeroEconomico(
        propietarioId,
        numeroEconomico
      );

    if (numeroExistente && numeroExistente.id !== id) {
      throw new AppError(
        "El número económico ya pertenece a otro vehículo de esta empresa.",
        409,
        "NUMERO_ECONOMICO_DUPLICADO"
      );
    }

    // Comprobar placas
    if (placas) {
      const placasExistentes =
        await vehiculosRepository.obtenerPorPlacas(placas);

      if (placasExistentes && placasExistentes.id !== id) {
        throw new AppError(
          "Las placas ya están registradas en otro vehículo.",
          409,
          "PLACAS_DUPLICADAS"
        );
      }
    }

    // Validar la combinación final de tipo y capacidades
    this.validarCapacidades(
      tipoOperacion,
      capacidadPasajeros,
      capacidadCargaKg === null
        ? null
        : Number(capacidadCargaKg)
    );

    return vehiculosRepository.actualizar(id, data);
  }

  // Baja lógica
  async desactivar(id: string) {

    const vehiculo = await this.obtenerPorId(id);

    if (!vehiculo.activo) {
      throw new AppError(
        "El vehículo ya está desactivado.",
        409,
        "VEHICULO_INACTIVO"
      );
    }

    return vehiculosRepository.desactivar(id);
  }
}

// Instancia reutilizable
export const vehiculosService = new VehiculosService();
