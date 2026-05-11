const express = require('express');
const {
    getSurveyQuestions,
    getSurveyQuestion,
    addSurveyQuestion,
    updateSurveyQuestion,
    deleteSurveyQuestion,
} = require('../controllers/surveyQuestionController');
const { authenticateUser } = require('../middlewares/authUser');
const authorizeAdmin = require('../middlewares/authorizeAdmin');
const validateRequest = require('../middlewares/validateRequest');

const surveyQuestionRouter = express.Router();

surveyQuestionRouter.use((req, res, next) => {
    next();
});

surveyQuestionRouter.get('/', getSurveyQuestions);
surveyQuestionRouter.get('/:questionId', getSurveyQuestion);
surveyQuestionRouter.post(
    '/',
    authenticateUser,
    authorizeAdmin,
    validateRequest({ required: ['survey', 'surveySection', 'question', 'questionType'] }),
    addSurveyQuestion
);
surveyQuestionRouter.put('/:questionId', authenticateUser, authorizeAdmin, updateSurveyQuestion);
surveyQuestionRouter.delete('/:questionId', authenticateUser, authorizeAdmin, deleteSurveyQuestion);

module.exports = surveyQuestionRouter;
