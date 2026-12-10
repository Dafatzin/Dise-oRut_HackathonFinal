
import type { ErrorRequestHandler } from "express";
import { AppError } from "../errors/app-error.js";

export const errorHandler: ErrorRequestHandler = (
  error,
  _req,
  res,
  _next
) => {

  // Errores controlados de nuestra aplicación
  if (error instanceof AppError) {
    res.status(error.statusCode).json({
      status: "error",
      code: error.code,
      message: error.message,
      ...(error.details !== undefined
        ? { details: error.details }
        : {})
    });

    return;
  }

  // Errores inesperados
  console.error("Error no controlado:", error);

  res.status(500).json({
    status: "error",
    code: "INTERNAL_SERVER_ERROR",
    message: "Ocurrió un error interno en el servidor."
  });
};
