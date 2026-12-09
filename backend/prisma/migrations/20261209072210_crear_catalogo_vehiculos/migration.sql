-- CreateEnum
CREATE TYPE "TipoVehiculo" AS ENUM ('VAN', 'AUTOBUS', 'CAMIONETA', 'OTRO');

-- CreateEnum
CREATE TYPE "EstadoVehiculo" AS ENUM ('DISPONIBLE', 'EN_RUTA', 'MANTENIMIENTO', 'FUERA_SERVICIO');

-- CreateTable
CREATE TABLE "vehiculos" (
    "id" UUID NOT NULL,
    "nombre" TEXT NOT NULL,
    "tipo" "TipoVehiculo" NOT NULL,
    "placas" TEXT NOT NULL,
    "marca" TEXT,
    "modelo" TEXT,
    "anio" INTEGER,
    "capacidadPasajeros" INTEGER NOT NULL,
    "capacidadCargaKg" DOUBLE PRECISION,
    "estado" "EstadoVehiculo" NOT NULL DEFAULT 'DISPONIBLE',
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "vehiculos_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "vehiculos_placas_key" ON "vehiculos"("placas");

-- CreateIndex
CREATE INDEX "vehiculos_tipo_estado_idx" ON "vehiculos"("tipo", "estado");

-- CreateIndex
CREATE INDEX "vehiculos_activo_idx" ON "vehiculos"("activo");
