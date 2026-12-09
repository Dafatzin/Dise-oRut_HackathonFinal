/*
  Warnings:

  - You are about to drop the column `tipoPropiedad` on the `vehiculos` table. All the data in the column will be lost.
  - Added the required column `modalidadIncorporacion` to the `vehiculos` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "ModalidadIncorporacion" AS ENUM ('PROPIO', 'RENTADO', 'PRESTADO', 'SUBCONTRATADO');

-- AlterTable
ALTER TABLE "vehiculos" DROP COLUMN "tipoPropiedad",
ADD COLUMN     "modalidadIncorporacion" "ModalidadIncorporacion" NOT NULL;

-- DropEnum
DROP TYPE "TipoPropiedad";
