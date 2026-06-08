const crypto = require('crypto');
const _ = require('underscore');
const queryString = require('query-string');

const ApiError = require('../utils/ApiError');

const validateKashierHash = (
    req,
    res,
    next
) => {

    const { data } = req.body;

    const signatureKeys =
        [...data.signatureKeys].sort();

    const pickedData =
        _.pick(
            data,
            signatureKeys
        );

    const payload =
        queryString.stringify(
            pickedData
        );

    const generatedHash =
        crypto
            .createHmac(
                'sha256',
                process.env.KASHIER_API_KEY
            )
            .update(payload)
            .digest('hex');

    const receivedHash =
        req.headers[
            'x-kashier-signature'
        ];

    if (
        generatedHash !==
        receivedHash
    ) {
        return next(
            new ApiError(
                'Invalid signature',
                401
            )
        );
    }

    next();
};

module.exports =
    validateKashierHash;