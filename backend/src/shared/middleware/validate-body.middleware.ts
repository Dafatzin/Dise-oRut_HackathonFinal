
import type { RequestHandler } from "express";
import type { ZodType } from "zod";

import { AppError } from "../errors/app-error.js";

export const validateBody = (
  schema: ZodType
): RequestHandler => {

  return (req, _res, next) => {

    const result = schema.safeParse(req.body);

    if (!result.success) {
      const details = result.error.issues.map((issue) => ({
        campo: issue.path.join("."),
        mensaje: issue.message
      }));

      next(
        new AppError(
          "Los datos enviados no son válidos.",
          400,
          "VALIDATION_ERROR",
          details
        )
      );

      return;
    }

    // Sustituimos el body por los datos ya validados
    req.body = result.data;

    next();
  };
};
