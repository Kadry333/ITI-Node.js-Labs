const ApiError = require("../utils/ApiError");

const validate = (schema) => {
  return async (req, res, next) => {
    try {
      for (const key in schema) {
        const value = await schema[key].validateAsync(req[key]);
        req[key] = value;
      }
      next();
    } catch (error) {
      return next(
        new ApiError(
          error.details && error.details[0]
            ? error.details[0].message
            : error.message,
          400,
        ),
      );
    }
  };
};

module.exports = validate;
