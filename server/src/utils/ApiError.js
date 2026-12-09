// Error con código HTTP; el middleware de errores lo convierte en { error: mensaje }
class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

module.exports = ApiError;
