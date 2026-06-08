const Donation = require('../models/Donation');
const axios = require('axios');

const createDonation = async (amount, userId) => {

    return await Donation.create({
        amount,
        user: userId
    });
};

const updateDonation = async (id, data) => {

    return await Donation.findByIdAndUpdate(id, data,
        { new: true }
    );
};

const handleWebhook = async (
    donationId,
    status
) => {

    return await Donation.findByIdAndUpdate(
        donationId,
        {
            status
        },
        {
            new: true
        }
    );
};

const createPaymentLink = async (
    donation
) => {
console.log(process.env.KASHIER_WEBHOOK_URL);
    const response = await axios.post(
        'https://test-api.kashier.io/v3/payment/sessions',
        {
            maxFailureAttempts: 3,
            paymentType: 'credit',
            amount: donation.amount.toString(),
            currency: 'EGP',
            order: donation._id,
            merchantRedirect:
                'https://example.com/redirect',
            display: 'en',
            type: 'one-time',
            allowedMethods: 'card,wallet',
            redirectMethod: null,
            iframeBackgroundColor: '#FFFFFF',
            metaData: {
                customKey: 'customValue',
                displayNotes: {
                    key: 'value'
                }
            },
            merchantId:
                process.env.KASHIER_MERCHANT_ID,
            failureRedirect: false,
            brandColor: '#33e7ffff',
            defaultMethod: 'card',
            description:
                'Donation Payment',
            manualCapture: false,
            saveCard: null,
            retrieveSavedCard: true,
            interactionSource:
                'ECOMMERCE',
            enable3DS: true,
            serverWebhook:process.env.KASHIER_WEBHOOK_URL
        },
        {
            headers: {
                Authorization:
                    process.env.KASHIER_SECRET_KEY,
                'api-key':
                    process.env.KASHIER_API_KEY
            }
        }
    );

    return response.data;
};
const listMyDonations = async (userId) => {
    return await Donation.find({user: userId}).sort({createdAt: -1});
};
const listAllDonations = async () => {

    return await Donation.find().populate('user','name email')
        .sort({
            createdAt: -1
        });
};
module.exports = {
    createDonation,
    updateDonation,
    handleWebhook,
    createPaymentLink,
    listMyDonations,
    listAllDonations
};