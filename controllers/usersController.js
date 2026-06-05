const userService = require('../services/usersService');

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

const createUser = async (req, res) => {
    const user = await userService.createUser(req.body);

    res.status(201).json({
        message: "User created successfully",
        user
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
    createUser,
    updateUser,
    deleteUser
};