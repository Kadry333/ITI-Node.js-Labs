const userService = require('../services/usersService');
const bcrypt = require('bcrypt');
const ApiError = require('../utils/ApiError');
const jwt = require('jsonwebtoken');
const { promisify } = require('util');
const emailService = require('../services/emailService');

const readUsers = async (req, res) => {
    const data = await userService.readUsers();

    res.status(200).json({
        message: "Users found",
        data
    });
};

const getUserById = async (req, res) => {
    const user = await userService.getUserById(req.params.id);

    if (!user) {
        return res.status(404).json({
            message: "user not found"
        });
    }

    res.status(200).json({
        message: "User found",
        user
    });
};



//auth
const signup = async (req, res, next) => {

    const hashedPassword = await bcrypt.hash(
        req.body.password,
        12
    );

    const user = await userService.createUser({
        name: req.body.name,
        email: req.body.email,
        password: hashedPassword,
        role: req.body.role
    });
    await emailService.sendEmail(
    'welcome',
    {
        name: user.name
    },
    user.email,
    'Welcome to our platform'
);

    res.status(201).json({
        message: "user created successfully",
        user
    });
};
const login = async (req, res, next) => {

    const user = await userService.getUserByEmail(
        req.body.email
    );

    if (!user) {
        return next(
            new ApiError(
                "Invalid email or password",
                401
            )
        );
    }

    const isMatch = await bcrypt.compare(
        req.body.password,
        user.password
    );

    if (!isMatch) {
        return next(
            new ApiError(
                "Invalid email or password",
                401
            )
        );
    }
    const token = await promisify(jwt.sign)(
    {
        id: user._id,
        role: user.role
    },
    process.env.JWT_SECRET
);

    res.status(200).json({
    message: "Login successful",
    token
});
};





const updateUser = async (req, res) => {
    const user = await userService.updateUser(
        req.params.id,
        req.body
    );

    if (!user) {
        return res.status(404).json({
            message: "user not found"
        });
    }

    res.status(200).json({
        message: "User updated successfully",
        user
    });
};

const deleteUser = async (req, res) => {
    const user = await userService.deleteUser(req.params.id);

    if (!user) {
        return res.status(404).json({
            message: "user not found"
        });
    }

    res.status(200).json({
        message: "User deleted successfully",
        user
    });
};

module.exports = {
    readUsers,
    getUserById,
    signup,
    updateUser,
    deleteUser,
    login
};