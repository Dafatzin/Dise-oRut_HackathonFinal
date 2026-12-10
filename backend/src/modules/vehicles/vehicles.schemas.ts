
import { z } from "zod";

// Clasificación física del vehículo
const tipoVehiculoSchema = z.enum([
  "SEDAN",
  "CAMIONETA",
  "VAN",
  "MINIBUS",
  "AUTOBUS",
  "CAMION",
  "TRACTOCAMION",
  "OTRO"
]);

// Tipo de operación
const tipoOperacionSchema = z.enum([
  "PASAJEROS",
  "CARGA"
]);

// Modalidad de incorporación
const modalidadIncorporacionSchema = z.enum([
  "PROPIO",
  "RENTADO",
  "PRESTADO",
  "SUBCONTRATADO"
]);

// Propiedades compartidas por creación y actualización
const vehiculoBaseSchema = z.object({

  numeroEconomico: z
    .string()
    .trim()
    .min(2, "El número económico debe tener al menos 2 caracteres.")
    .max(30, "El número económico es demasiado largo."),

  tipoUnidad: tipoVehiculoSchema,

  tipoOperacion: tipoOperacionSchema,

  modalidadIncorporacion: modalidadIncorporacionSchema,

  marca: z
    .string()
    .trim()
    .min(1)
    .max(80)
    .nullable()
    .optional(),

  modelo: z
    .string()
    .trim()
    .min(1)
    .max(80)
    .nullable()
    .optional(),

  anio: z
    .number()
    .int()
    .min(1980)
    .max(new Date().getFullYear() + 1)
    .nullable()
    .optional(),

  placas: z
    .string()
    .trim()
    .toUpperCase()
    .min(5)
    .max(12)
    .nullable()
    .optional(),

  capacidadPasajeros: z
    .number()
    .int()
    .positive()
    .nullable()
    .optional(),

  capacidadCargaKg: z
    .number()
    .positive()
    .nullable()
    .optional(),

  capacidadVolumenM3: z
    .number()
    .positive()
    .nullable()
    .optional(),

  empresaPropietariaId: z
    .string()
    .uuid("El identificador de la empresa propietaria no es válido."),

  empresaOperadoraId: z
    .string()
    .uuid("El identificador de la empresa operadora no es válido.")
});

// Validación para registrar un vehículo
export const crearVehiculoSchema =
  vehiculoBaseSchema.superRefine((data, ctx) => {

    if (
      data.tipoOperacion === "PASAJEROS" &&
      (!data.capacidadPasajeros || data.capacidadPasajeros <= 0)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["capacidadPasajeros"],
        message: "Los vehículos de pasajeros deben tener una capacidad válida."
      });
    }

    if (
      data.tipoOperacion === "CARGA" &&
      (!data.capacidadCargaKg || data.capacidadCargaKg <= 0)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["capacidadCargaKg"],
        message: "Los vehículos de carga deben tener una capacidad válida en kg."
      });
    }
  });

// Validación para actualizar un vehículo
export const actualizarVehiculoSchema =
  vehiculoBaseSchema.partial().refine(
    (data) => Object.values(data).some(
      (value) => value !== undefined
    ),
    "Debes proporcionar al menos un campo para actualizar."
  );

// Tipos TypeScript derivados de Zod
export type CrearVehiculoDTO = z.infer<
  typeof crearVehiculoSchema
>;

export type ActualizarVehiculoDTO = z.infer<
  typeof actualizarVehiculoSchema
>;
