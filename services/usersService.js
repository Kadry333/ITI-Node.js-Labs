const fs = require('fs').promises;
const User = require('../models/User');
const readUsers = async () => {
    return await User.find();
};


const createUser = async (data) => {
    return await User.create(data);
};

const getUserById = async (id) => {
   return await User.findById(id);
};

const updateUser = async (id, data) => {
   return await User.findByIdAndUpdate(id, data, { new: true });
};

const deleteUser = async (id) => {
    return await User.findByIdAndDelete(id);
};





//auth
const getUserByEmail = async (email) => {
    return await User.findOne({ email });
};

module.exports = {
    readUsers,
    createUser,
    getUserById,
    updateUser,
    deleteUser,
    getUserByEmail
};