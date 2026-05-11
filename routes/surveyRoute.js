const express = require('express');
const {
    getSurveys,
    getSurvey,
    addSurvey,
    updateSurvey,
    deleteSurvey,
} = require('../controllers/surveyController');
const { authenticateUser } = require('../middlewares/authUser');
const authorizeAdmin = require('../middlewares/authorizeAdmin');
const validateRequest = require('../middlewares/validateRequest');

const surveyRouter = express.Router();

surveyRouter.use((req, res, next) => {
    next();
});

surveyRouter.get('/', getSurveys);
surveyRouter.get('/:surveyId', getSurvey);
surveyRouter.post(
    '/',
    authenticateUser,
    authorizeAdmin,
    validateRequest({ required: ['title'] }),
    addSurvey
);
surveyRouter.put('/:surveyId', authenticateUser, authorizeAdmin, updateSurvey);
surveyRouter.delete('/:surveyId', authenticateUser, authorizeAdmin, deleteSurvey);

module.exports = surveyRouter;
