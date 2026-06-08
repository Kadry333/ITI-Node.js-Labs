const Joi = require('joi');

const createDonationSchema = {
    body: Joi.object({
        amount: Joi.number()
            .min(10)
            .required()
    })
};

module.exports = {
    createDonationSchema
};