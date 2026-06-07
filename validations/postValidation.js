const Joi = require('joi');

const createPostSchema = {
    body: Joi.object({
        title: Joi.string()
            .min(3)
            .required(),

        content: Joi.string()
            .required()
    })
};
const updatePostSchema = {
    body: Joi.object({
        title: Joi.string()
            .min(3),

        content: Joi.string(),

        userId: Joi.string()
    })
};
module.exports = {
    createPostSchema,
    updatePostSchema
};