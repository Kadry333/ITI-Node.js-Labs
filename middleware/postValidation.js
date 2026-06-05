const { body, validationResult } = require('express-validator');

const createPostValidation = [
    body('title')
        .notEmpty()
        .withMessage('title is required'),

    body('content')
        .notEmpty()
        .withMessage('content is required'),

    body('userId')
        .notEmpty()
        .withMessage('userId is required'),

    (req, res, next) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                errors: errors.array()
            });
        }

        next();
    }
];

module.exports = {
    createPostValidation
};