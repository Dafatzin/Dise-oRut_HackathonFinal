
import { prisma } from "../../config/prisma.js";

import type {
  CrearVehiculoDTO,
  ActualizarVehiculoDTO
} from "./vehicles.schemas.js";

export class VehiculosRepository {

  // Incluir información básica de las empresas relacionadas
  private readonly incluirEmpresas = {
    empresaPropietaria: {
      select: {
        id: true,
        nombre: true
      }
    },
    empresaOperadora: {
      select: {
        id: true,
        nombre: true
      }
    }
  };

  // Registrar vehículo
  async crear(data: CrearVehiculoDTO) {

    const {
      empresaPropietariaId,
      empresaOperadoraId,
      ...datosVehiculo
    } = data;

    return prisma.vehiculo.create({
      data: {
        ...datosVehiculo,

        empresaPropietaria: {
          connect: { id: empresaPropietariaId }
        },

        empresaOperadora: {
          connect: { id: empresaOperadoraId }
        }
      },
      include: this.incluirEmpresas
    });
  }

  // Consultar todos los vehículos
  async obtenerTodos() {
    return prisma.vehiculo.findMany({
      include: this.incluirEmpresas,
      orderBy: {
        createdAt: "desc"
      }
    });
  }

  // Buscar vehículo por UUID
  async obtenerPorId(id: string) {
    return prisma.vehiculo.findUnique({
      where: { id },
      include: this.incluirEmpresas
    });
  }

  // Buscar vehículo por placas
  async obtenerPorPlacas(placas: string) {
    return prisma.vehiculo.findUnique({
      where: { placas },
      include: this.incluirEmpresas
    });
  }

  // Buscar número económico dentro de una empresa propietaria
  async obtenerPorNumeroEconomico(
    empresaPropietariaId: string,
    numeroEconomico: string
  ) {
    return prisma.vehiculo.findUnique({
      where: {
        empresaPropietariaId_numeroEconomico: {
          empresaPropietariaId,
          numeroEconomico
        }
      },
      include: this.incluirEmpresas
    });
  }

  // Actualizar vehículo
  async actualizar(
    id: string,
    data: ActualizarVehiculoDTO
  ) {

    const {
      empresaPropietariaId,
      empresaOperadoraId,
      ...datosVehiculo
    } = data;

    return prisma.vehiculo.update({
      where: { id },
      data: {
        ...datosVehiculo,

        ...(empresaPropietariaId !== undefined
          ? {
              empresaPropietaria: {
                connect: { id: empresaPropietariaId }
              }
            }
          : {}),

        ...(empresaOperadoraId !== undefined
          ? {
              empresaOperadora: {
                connect: { id: empresaOperadoraId }
              }
            }
          : {})
      },
      include: this.incluirEmpresas
    });
  }

  // Baja lógica
  async desactivar(id: string) {
    return prisma.vehiculo.update({
      where: { id },
      data: {
        activo: false
      }
    });
  }
}

export const vehiculosRepository = new VehiculosRepository();
