const jwt = require('jsonwebtoken');
const { promisify } = require('util');

const ApiError = require('../utils/ApiError');
const User = require('../models/User');

const auth = async (req, res, next) => {

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return next(
            new ApiError(
                'You are not logged in',
                401
            )
        );
    }

    const token = authHeader.split(' ')[1];

    const decoded = await promisify(jwt.verify)(
        token,
        process.env.JWT_SECRET
    );

    const user = await User.findById(decoded.id);

    if (!user) {
        return next(
            new ApiError(
                'User no longer exists',
                401
            )
        );
    }

    req.user = user;

    next();
};

module.exports = auth;