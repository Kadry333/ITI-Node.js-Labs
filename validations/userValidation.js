const Joi = require('joi');

const signupSchema = {
    body: Joi.object({
        name: Joi.string()
            .min(3)
            .required(),

        email: Joi.string()
            .email()
            .required(),

        password: Joi.string()
            .min(6)
            .required(),

        passwordConfirm: Joi.string()
            .valid(Joi.ref('password'))
            .required()
            .messages({
                'any.only': 'passwords do not match'
            }),

        role: Joi.string()
            .valid('user', 'admin')
    })
};
const loginSchema = {
    body: Joi.object({
        email: Joi.string()
            .email()
            .required(),

        password: Joi.string()
            .required()
    })
};

module.exports = {
    signupSchema,
    loginSchema
};