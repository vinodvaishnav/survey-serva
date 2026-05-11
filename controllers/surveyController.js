const surveyService = require('../services/survey.service');

const getSurveys = async (req, res, next) => {
    try {
        const surveys = await surveyService.getSurveys(req.query);
        res.send({ success: true, data: surveys });
    } catch (err) {
        next(err);
    }
};

const getSurvey = async (req, res, next) => {
    try {
        const survey = await surveyService.getSurvey({ _id: req.params.surveyId });
        if (!survey) {
            return res.status(404).send({ success: false, message: 'Survey not found.' });
        }
        res.send({ success: true, data: survey });
    } catch (err) {
        next(err);
    }
};

const addSurvey = async (req, res, next) => {
    try {
        req.body.createdBy = req.userId;
        const survey = await surveyService.addSurvey(req.body);
        res.status(201).send({ success: true, data: survey });
    } catch (err) {
        next(err);
    }
};

const updateSurvey = async (req, res, next) => {
    try {
        const updatedSurvey = await surveyService.updateSurvey(req.params.surveyId, req.body);
        if (!updatedSurvey) {
            return res.status(404).send({ success: false, message: 'Survey not found.' });
        }
        res.send({ success: true, data: updatedSurvey });
    } catch (err) {
        next(err);
    }
};

const deleteSurvey = async (req, res, next) => {
    try {
        const deletedSurvey = await surveyService.deleteSurvey(req.params.surveyId);
        if (!deletedSurvey) {
            return res.status(404).send({ success: false, message: 'Survey not found.' });
        }
        res.send({ success: true, message: 'Survey deleted.' });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    getSurveys,
    getSurvey,
    addSurvey,
    updateSurvey,
    deleteSurvey,
};
