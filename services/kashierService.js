const axios = require('axios');

const createPaymentSession = async (donation) => {

    const response = await axios.post(
        'https://test-api.kashier.io/v3/payment/sessions',
        {
            amount: donation.amount,
            currency: 'EGP',
            merchantOrderId: donation._id.toString(),
            description: 'Donation Payment'
        },
        {
            headers: {
                Authorization: process.env.KASHIER_SECRET_KEY
            }
        }
    );

    return response.data;
};

module.exports = {
    createPaymentSession
};