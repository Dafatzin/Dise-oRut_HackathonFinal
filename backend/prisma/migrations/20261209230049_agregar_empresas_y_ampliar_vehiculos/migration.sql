/*
  Warnings:

  - You are about to drop the column `estado` on the `vehiculos` table. All the data in the column will be lost.
  - You are about to drop the column `nombre` on the `vehiculos` table. All the data in the column will be lost.
  - You are about to drop the column `tipo` on the `vehiculos` table. All the data in the column will be lost.
  - You are about to alter the column `capacidadCargaKg` on the `vehiculos` table. The data in that column could be lost. The data in that column will be cast from `DoublePrecision` to `Decimal(12,2)`.
  - A unique constraint covering the columns `[empresaPropietariaId,numeroEconomico]` on the table `vehiculos` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `empresaOperadoraId` to the `vehiculos` table without a default value. This is not possible if the table is not empty.
  - Added the required column `empresaPropietariaId` to the `vehiculos` table without a default value. This is not possible if the table is not empty.
  - Added the required column `numeroEconomico` to the `vehiculos` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tipoOperacion` to the `vehiculos` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tipoPropiedad` to the `vehiculos` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tipoUnidad` to the `vehiculos` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "TipoOperacion" AS ENUM ('PASAJEROS', 'CARGA');

-- CreateEnum
CREATE TYPE "TipoPropiedad" AS ENUM ('PROPIO', 'RENTADO', 'SUBCONTRATADO');

-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "TipoVehiculo" ADD VALUE 'SEDAN';
ALTER TYPE "TipoVehiculo" ADD VALUE 'MINIBUS';
ALTER TYPE "TipoVehiculo" ADD VALUE 'CAMION';
ALTER TYPE "TipoVehiculo" ADD VALUE 'TRACTOCAMION';

-- DropIndex
DROP INDEX "vehiculos_tipo_estado_idx";

-- AlterTable
ALTER TABLE "vehiculos" DROP COLUMN "estado",
DROP COLUMN "nombre",
DROP COLUMN "tipo",
ADD COLUMN     "capacidadVolumenM3" DECIMAL(12,3),
ADD COLUMN     "empresaOperadoraId" UUID NOT NULL,
ADD COLUMN     "empresaPropietariaId" UUID NOT NULL,
ADD COLUMN     "estadoOperativo" "EstadoVehiculo" NOT NULL DEFAULT 'DISPONIBLE',
ADD COLUMN     "numeroEconomico" TEXT NOT NULL,
ADD COLUMN     "tipoOperacion" "TipoOperacion" NOT NULL,
ADD COLUMN     "tipoPropiedad" "TipoPropiedad" NOT NULL,
ADD COLUMN     "tipoUnidad" "TipoVehiculo" NOT NULL,
ALTER COLUMN "placas" DROP NOT NULL,
ALTER COLUMN "capacidadPasajeros" DROP NOT NULL,
ALTER COLUMN "capacidadCargaKg" SET DATA TYPE DECIMAL(12,2);

-- CreateTable
CREATE TABLE "empresas" (
    "id" UUID NOT NULL,
    "nombre" TEXT NOT NULL,
    "razonSocial" TEXT,
    "rfc" TEXT,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "empresas_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "empresas_rfc_key" ON "empresas"("rfc");

-- CreateIndex
CREATE INDEX "vehiculos_tipoOperacion_estadoOperativo_idx" ON "vehiculos"("tipoOperacion", "estadoOperativo");

-- CreateIndex
CREATE INDEX "vehiculos_empresaOperadoraId_estadoOperativo_idx" ON "vehiculos"("empresaOperadoraId", "estadoOperativo");

-- CreateIndex
CREATE UNIQUE INDEX "vehiculos_empresaPropietariaId_numeroEconomico_key" ON "vehiculos"("empresaPropietariaId", "numeroEconomico");

-- AddForeignKey
ALTER TABLE "vehiculos" ADD CONSTRAINT "vehiculos_empresaPropietariaId_fkey" FOREIGN KEY ("empresaPropietariaId") REFERENCES "empresas"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "vehiculos" ADD CONSTRAINT "vehiculos_empresaOperadoraId_fkey" FOREIGN KEY ("empresaOperadoraId") REFERENCES "empresas"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
