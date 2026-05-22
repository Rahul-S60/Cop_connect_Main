
/**
 * Authentication and User Error Classes
 */

export class AuthError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AuthError";
  }
}

export class InvalidCredentialsError extends AuthError {
  constructor() {
    super("Invalid credentials");
    this.name = "InvalidCredentialsError";
  }
}

export class NotAuthenticatedError extends AuthError {
  constructor() {
    super("Not authenticated");
    this.name = "NotAuthenticatedError";
  }
}

export class TokenInvalidError extends AuthError {
  constructor() {
    super("Invalid token");
    this.name = "TokenInvalidError";
  }
}

export class UserNotFoundError extends AuthError {
  constructor() {
    super("User not found");
    this.name = "UserNotFoundError";
  }
}
