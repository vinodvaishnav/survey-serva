const SurveyModel = require('../models/surveyModel');
const SurveyQuestionModel = require('../models/surveyQuestionModel');

const getSurveys = async (filter = {}, limit = 50, orderBy = 'createdAt', direction = -1) => {
    return SurveyModel.find(filter)
        .populate('broadCast')
        .populate({ path: 'questions', populate: 'options' })
        .limit(limit)
        .sort({ [orderBy]: direction });
};

const getSurvey = async (where) => {
    if (!where || Object.keys(where).length === 0) {
        return null;
    }

    return SurveyModel.findOne(where)
        .populate('broadCast')
        .populate({ path: 'questions', populate: 'options' });
};

const addSurvey = async (surveyData) => {
    const survey = new SurveyModel(surveyData);
    await survey.save();
    return survey;
};

const updateSurvey = async (surveyId, updateData) => {
    return SurveyModel.findByIdAndUpdate(surveyId, updateData, { new: true });
};

const deleteSurvey = async (surveyId) => {
    const survey = await SurveyModel.findByIdAndDelete(surveyId);
    if (!survey) {
        return null;
    }

    await SurveyQuestionModel.deleteMany({ survey: surveyId });
    return survey;
};

module.exports = {
    getSurveys,
    getSurvey,
    addSurvey,
    updateSurvey,
    deleteSurvey,
};
