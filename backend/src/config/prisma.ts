
import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";

// Obtener la URL de conexión
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error(
    "DATABASE_URL no está definida en las variables de entorno."
  );
}

// Crear el adaptador PostgreSQL
const adapter = new PrismaPg({
  connectionString,
});

// Crear una única instancia de Prisma Client
export const prisma = new PrismaClient({
  adapter,
});
