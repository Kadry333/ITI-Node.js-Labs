const donationService =
    require('../services/donationService');

const createDonation = async (req,res,next) => {

    const donation = await donationService.createDonation(
            req.body.amount,
            req.user._id
        );

    const paymentSession =
        await donationService.createPaymentLink(
            donation
        );

    const updatedDonation =
        await donationService.updateDonation(
            donation._id,
            {
                providerSessionId:
                    paymentSession._id,

                link:
                    paymentSession.sessionUrl
            }
        );

    res.status(201).json({
        message:
            'Donation created successfully',
        donation:
            updatedDonation
    });
};

const Donation =
    require('../models/Donation');

const emailService =
    require('../services/emailService');

const handleWebhook = async (req, res, next) => {

    const donationId =
        req.body.data.merchantOrderId;

    const paymentStatus =
        req.body.data.status;

    await donationService.updateDonation(
        donationId,
        {
            status:
                paymentStatus === 'SUCCESS'
                    ? 'completed'
                    : 'failed'
        }
    );

    if (
        paymentStatus === 'SUCCESS'
    ) {

        const donation =
            await Donation.findById(
                donationId
            ).populate('user');

        await emailService.sendEmail(
            'donationSuccess',
            {
                name:
                    donation.user.name,

                amount:
                    donation.amount,

                donationId:
                    donation._id
            },
            donation.user.email,
            'Thank you for your donation!'
        );
    }

    res.status(200).json({
        success: true
    });
};
const listMyDonations = async (req, res, next) => {
    const donations = await donationService.listMyDonations(req.user._id);

    res.status(200).json({
        status: 'success',
        data: donations
    });
};
const listAllDonations = async (req,res,next) => {

    const donations = await donationService.listAllDonations();

    res.status(200).json({
        status: 'success',
        data: donations
    });
};
module.exports = {
    createDonation,
    handleWebhook,
    listMyDonations,
    listAllDonations
};