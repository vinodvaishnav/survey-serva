const express = require('express');
const {
    getQuestionOptions,
    getQuestionOption,
    addQuestionOption,
    updateQuestionOption,
    deleteQuestionOption,
} = require('../controllers/optionController');
const { authenticateUser } = require('../middlewares/authUser');
const authorizeAdmin = require('../middlewares/authorizeAdmin');
const validateRequest = require('../middlewares/validateRequest');

const optionRouter = express.Router();

optionRouter.use((req, res, next) => {
    next();
});

optionRouter.get('/', getQuestionOptions);
optionRouter.get('/:optionId', getQuestionOption);
optionRouter.post(
    '/',
    authenticateUser,
    authorizeAdmin,
    validateRequest({ required: ['question', 'optionText', 'weightage'] }),
    addQuestionOption
);
optionRouter.put('/:optionId', authenticateUser, authorizeAdmin, updateQuestionOption);
optionRouter.delete('/:optionId', authenticateUser, authorizeAdmin, deleteQuestionOption);

module.exports = optionRouter;
