const { ROLE } = require('../constants/modules');
const ROLES = require('../constants/roles');
const UserModel = require('../models/userModel');
const _ = require('lodash/core');

const getUsers = async (where = null, limit = 20, orderBy = "_id", direction = 1) => {
    where.userRole = ROLES.USER;

    const movies = await UserModel
        .find(where)
        .select('_id firstName lastName email status')
        .limit(limit)
        .sort({
            [orderBy]: direction
        });

    return movies;
}

const getUser = async (where) => {
    if (_.isEmpty(where)) {
        return null;
    }

    let user = await UserModel
        .findOne(where)
        .select("-password -salt")

    return user;
}

const isUserExists = async (where) => {
    const isExists = await UserModel.exists(where);
    if (isExists) {
        return true;
    }

    return false;
}

const addUser = async (userData) => {
    try {
        user = new UserModel(userData);

        await user.save();

        res.send({
            message: `User: ${userData.firstName} - Added`
        });
    } catch (error) {
        res.status(500).send({ message: 'Error adding user' });
    }
}

const updateUser = async (userId, updateData) => {

    const updatedUser = await UserModel.findByIdAndUpdate(userId, updateData);

    return updatedUser;
}

module.exports = {
    addUser,
    isUserExists,
    getUser,
    getUsers,
    updateUser,
}