const ApiError = require('../utils/ApiError');

const restrictTo = (...roles) => {
    return (req, res, next) => {

        if (!roles.includes(req.user.role)) {
            return next(
                new ApiError(
                    'You do not have permission',
                    403
                )
            );
        }

        next();
    };
};

module.exports = restrictTo;