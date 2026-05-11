const surveyQuestionService = require('../services/surveyQuestion.service');

const getSurveyQuestions = async (req, res, next) => {
    try {
        const filter = { ...req.query };
        const questions = await surveyQuestionService.getSurveyQuestions(filter);
        res.send({ success: true, data: questions });
    } catch (err) {
        next(err);
    }
};

const getSurveyQuestion = async (req, res, next) => {
    try {
        const question = await surveyQuestionService.getSurveyQuestion({ _id: req.params.questionId });
        if (!question) {
            return res.status(404).send({ success: false, message: 'Survey question not found.' });
        }
        res.send({ success: true, data: question });
    } catch (err) {
        next(err);
    }
};

const addSurveyQuestion = async (req, res, next) => {
    try {
        const question = await surveyQuestionService.addSurveyQuestion(req.body);
        res.status(201).send({ success: true, data: question });
    } catch (err) {
        next(err);
    }
};

const updateSurveyQuestion = async (req, res, next) => {
    try {
        const updatedQuestion = await surveyQuestionService.updateSurveyQuestion(req.params.questionId, req.body);
        if (!updatedQuestion) {
            return res.status(404).send({ success: false, message: 'Survey question not found.' });
        }
        res.send({ success: true, data: updatedQuestion });
    } catch (err) {
        next(err);
    }
};

const deleteSurveyQuestion = async (req, res, next) => {
    try {
        const deletedQuestion = await surveyQuestionService.deleteSurveyQuestion(req.params.questionId);
        if (!deletedQuestion) {
            return res.status(404).send({ success: false, message: 'Survey question not found.' });
        }
        res.send({ success: true, message: 'Survey question deleted.' });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    getSurveyQuestions,
    getSurveyQuestion,
    addSurveyQuestion,
    updateSurveyQuestion,
    deleteSurveyQuestion,
};
