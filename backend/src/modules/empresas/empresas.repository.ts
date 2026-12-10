
import { prisma } from "../../config/prisma.js";
import type { Prisma } from "../../generated/prisma/client.js";

export class EmpresasRepository {

  // Registrar una nueva empresa
  async crear(data: Prisma.EmpresaCreateInput) {
    return prisma.empresa.create({
      data,
    });
  }

  // Consultar todas las empresas
  async obtenerTodas() {
    return prisma.empresa.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  // Buscar una empresa por su UUID
  async obtenerPorId(id: string) {
    return prisma.empresa.findUnique({
      where: {
        id,
      },
    });
  }

  // Buscar una empresa mediante su RFC
  async obtenerPorRFC(rfc: string) {
    return prisma.empresa.findUnique({
      where: {
        rfc,
      },
    });
  }

  // Actualizar información de una empresa
  async actualizar(
    id: string,
    data: Prisma.EmpresaUpdateInput
  ) {
    return prisma.empresa.update({
      where: {
        id,
      },
      data,
    });
  }

  // Desactivar una empresa (baja lógica)
  async desactivar(id: string) {
    return prisma.empresa.update({
      where: {
        id,
      },
      data: {
        activo: false,
      },
    });
  }


  // Contar vehículos activos relacionados con una empresa
  async contarVehiculosActivosRelacionados(id: string) {
    return prisma.vehiculo.count({
      where: {
        activo: true,
        OR: [
          { empresaPropietariaId: id },
          { empresaOperadoraId: id }
        ]
      }
    });
  }
}

// Exportamos una instancia reutilizable
export const empresasRepository = new EmpresasRepository();
