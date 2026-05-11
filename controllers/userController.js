const UserModel = require('../models/userModel');
const userService = require('../services/user.service');
const { encryptPassword, comparePassword } = require('../utils/encryptPassword');
const { generateToken } = require('../utils/authToken');

const validateUserData = (userInput) => {
    return true;
}

const sendRegistrationMail = (user) => {
    return;
}

const loginUser = async (req, res, next) => {
    const { email, password } = req.body;
    try {
        if (!email) {
            throw new Error('Please enter your Email!');
        }
        if (!password) {
            throw new Error('Please enter your Password!');
        }

        let user = await userService.getUser({ email: email });
        if (!user) {
            throw new Error('Given email is not registered!!');
        }

        let isValid = await comparePassword(password, user.password);
        if (!isValid) {
            throw new Error('Incorrect email or password!');
        }

        const authToken = generateToken({ user: user._id, role: user.userRole });

        res.send({
            authToken: authToken
        });
    } catch (err) {
        next(err);
    }
}

const registerUser = async (req, res, next) => {
    const userInput = req.body;
    try {
        // Validate
        validateUserData(userInput);

        // verify the given email if it already exists.
        let user = await userService.isUserExists({ email: userInput.email });
        if (user) {
            throw new Error('Given email is already registered!!');
        }

        // Encrypt the user password
        userInput.password = await encryptPassword(userInput.password);

        // store the user data in DB
        await userService.addUser(userInput);

        // Send confirmation mail with account activation link.
        sendRegistrationMail();

        res.send({
            message: 'Confirmation mail is sent to your registered email.'
        });
    } catch (err) {
        next(err);
    }
}

const getUserProfile = async (req, res) => {
    try {
        const userId = req.body.loggedInUser;
        const user = await userService.getUser({ _id: userId });

        res.send({
            success: true,
            message: "You are Authenticated",
            data: user,
        });
    } catch (err) {
        res.send({
            success: false,
            message: err.message,
        });
    }

    return;
}

const restPassword = (req, res) => {
    res.send({
        success: true,
        message: 'your password has been reset and shared on mail.'
    });
}

module.exports = {
    loginUser,
    registerUser,
    restPassword,
    getUserProfile
}