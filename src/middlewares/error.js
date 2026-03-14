const errorHandler = async (err, req, res, next) => {
  let error = { ...err };

  // Try to parse JSON error message, fallback to string message
  try {
    if (typeof err.message === "string" && err.message.startsWith("{")) {
      error = {
        ...JSON.parse(err.message),
        statusCode: err.statusCode,
      };
    } else {
      error = {
        message: err.message,
        statusCode: err.statusCode,
      };
    }
  } catch (parseError) {
    // If JSON parsing fails, use the original error message
    error = {
      message: err.message,
      statusCode: err.statusCode,
    };
  }

  // Log to console for dev
  console.log(err);

  // Mongoose bad ObjectId
  if (err.name === "CastError") {
    error = {
      message: `resource_not_found`,
      error: err.message,
      statusCode: 404,
    };
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    error = {
      message: `duplicate_field_value_entered`,
      error: err.message,
      statusCode: 400,
    };
  }

  // Mongoose validation error
  if (err.name === "ValidationError") {
    error = {
      message: "validation_error",
      error: Object.values(err.errors).map((val) => val.message),
      statusCode: 400,
    };
  }

  // await LogModel({
  //   type: "backend",
  //   statusCode: error.statusCode || 500,
  //   message: error.message || "server_error",
  //   error: error.error
  //     ? JSON.stringify(error.error)
  //     : error.message || "Server Error",
  //   url: req.url,
  //   method: req.method,
  //   extra: {
  //     ...(req?.body ?? {}),
  //     ...(req?.query ?? {}),
  //   },
  // });

  res.status(error.statusCode || 500).json({
    message: error.message || "server_error",
    error: error.error || error.message || "Server Error",
  });
};

module.exports = errorHandler;
