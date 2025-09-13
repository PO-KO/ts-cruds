// Custom error classes for application-specific error handling.
export class AppError extends Error {
  readonly isOpertaional: boolean;
  readonly status: "error" | "fail";
  readonly statusCode: number;
  // Base error class
  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.status = statusCode >= 400 && statusCode < 500 ? "fail" : "error";
    this.isOpertaional = true;
  }
}

// Error for conflict situations (e.g., duplicate entries)
export class ConflictError extends AppError {
  constructor(message: string) {
    super(message, 409);
    this.name = "ConfilctError";
  }
}

// Error for entity not found situations
export class EntityNotFoundError extends AppError {
  constructor(message: string) {
    super(message, 404);
    this.name = "EntityNotFoundError";
  }
}

// Error for forbidden access
export class ForbiddenError extends AppError {
  constructor(message: string) {
    super(message, 403);
    this.name = "ForbiddenError";
  }
}

// Error for not found situations
export class NotFoundError extends AppError {
  constructor(message: string) {
    super(message, 404);
    this.name = "NotFoundError";
  }
}

// Error for unauthorized access
export class UnauthorizedError extends AppError {
  constructor(message: string) {
    super(message, 401);
    this.name = "UnauthorizedError";
  }
}

// Error for validation failures
export class ValidationError extends AppError {
  constructor(message: string) {
    super(message, 400);
    this.name = "ValidationError";
  }
}
