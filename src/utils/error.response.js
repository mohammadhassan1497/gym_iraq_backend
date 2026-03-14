class ErrorResponse extends Error {
  constructor(message, statusCode) {
    super(
      JSON.stringify({
        message: message.message,
        error: message.error,
      })
    );
    this.statusCode = statusCode;

    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = ErrorResponse;
