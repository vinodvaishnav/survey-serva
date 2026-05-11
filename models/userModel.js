const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
    },
    lastName: {
        type: String,
        required: false,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    salt: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        required: false,
    },
    userRole: {
        type: String,
        enum: ['admin', 'user'],
        required: true
    },
    status: {
        type: String,
        enum: ['active', 'inactive', 'blocked'],
        required: true,
        default: 'active'
    },
    emailVerified: {
        type: Boolean,
        required: true,
        default: false
    },
    phoneVerified: {
        type: Boolean,
        required: true,
        default: false
    },
}, { timestamps: true });

// @TODO: add pre and post hooks
const UserModel = mongoose.model('users', UserSchema);

module.exports = UserModel;