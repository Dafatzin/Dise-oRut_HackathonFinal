
export class AppError extends Error {
  constructor(
    message: string,
    public readonly statusCode: number = 400,
    public readonly code: string = "APPLICATION_ERROR",
    public readonly details?: unknown
  ) {
    super(message);

    this.name = "AppError";
  }
}
