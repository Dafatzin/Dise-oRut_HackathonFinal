
import { prisma } from "../config/prisma.js";

async function checkDatabase(): Promise<void> {
  try {
    const result = await prisma.$queryRaw<
      { connected: number }[]
    >`SELECT 1 AS connected`;

    console.log("Conexión con PostgreSQL exitosa.");
    console.log("Resultado:", result);
  } catch (error) {
    console.error("Error al conectar con PostgreSQL:", error);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

checkDatabase();
