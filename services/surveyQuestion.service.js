const SurveyQuestionModel = require('../models/surveyQuestionModel');
const SurveyModel = require('../models/surveyModel');
const QuestionOptionModel = require('../models/optionModel');

const getSurveyQuestions = async (filter = {}, limit = 50, orderBy = 'order', direction = 1) => {
    return SurveyQuestionModel.find(filter)
        .populate('survey')
        .populate('surveySection')
        .populate('options')
        .limit(limit)
        .sort({ [orderBy]: direction });
};

const getSurveyQuestion = async (where) => {
    if (!where || Object.keys(where).length === 0) {
        return null;
    }

    return SurveyQuestionModel.findOne(where)
        .populate('survey')
        .populate('surveySection')
        .populate('options');
};

const addSurveyQuestion = async (questionData) => {
    const question = new SurveyQuestionModel(questionData);
    await question.save();

    if (question.survey) {
        await SurveyModel.findByIdAndUpdate(question.survey, {
            $addToSet: { questions: question._id }
        });
    }

    return question;
};

const updateSurveyQuestion = async (questionId, updateData) => {
    return SurveyQuestionModel.findByIdAndUpdate(questionId, updateData, { new: true });
};

const deleteSurveyQuestion = async (questionId) => {
    const question = await SurveyQuestionModel.findByIdAndDelete(questionId);
    if (!question) {
        return null;
    }

    await QuestionOptionModel.deleteMany({ question: questionId });

    if (question.survey) {
        await SurveyModel.findByIdAndUpdate(question.survey, {
            $pull: { questions: questionId }
        });
    }

    return question;
};

module.exports = {
    getSurveyQuestions,
    getSurveyQuestion,
    addSurveyQuestion,
    updateSurveyQuestion,
    deleteSurveyQuestion,
};
