
import { z } from "zod";

// Validación del RFC mexicano
const rfcSchema = z
  .string()
  .trim()
  .toUpperCase()
  .regex(
    /^[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}$/,
    "El RFC no tiene un formato válido."
  )
  .nullable()
  .optional();

// Datos necesarios para registrar una empresa
export const crearEmpresaSchema = z.object({
  nombre: z
    .string()
    .trim()
    .min(2, "El nombre debe tener al menos 2 caracteres.")
    .max(120, "El nombre no puede superar 120 caracteres."),

  razonSocial: z
    .string()
    .trim()
    .min(2)
    .max(180)
    .nullable()
    .optional(),

  rfc: rfcSchema,
});

// Datos permitidos para actualizar una empresa
export const actualizarEmpresaSchema =
  crearEmpresaSchema
    .partial()
    .refine(
      (data) => Object.values(data).some(
        (value) => value !== undefined
      ),
      "Debes proporcionar al menos un campo para actualizar."
    );

// Tipos derivados de los esquemas
export type CrearEmpresaDTO = z.infer<
  typeof crearEmpresaSchema
>;

export type ActualizarEmpresaDTO = z.infer<
  typeof actualizarEmpresaSchema
>;
