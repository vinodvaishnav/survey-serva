const QuestionOptionModel = require('../models/optionModel');
const SurveyQuestionModel = require('../models/surveyQuestionModel');

const getQuestionOptions = async (filter = {}, limit = 50, orderBy = 'order', direction = 1) => {
    return QuestionOptionModel.find(filter)
        .populate('question')
        .limit(limit)
        .sort({ [orderBy]: direction });
};

const getQuestionOption = async (where) => {
    if (!where || Object.keys(where).length === 0) {
        return null;
    }

    return QuestionOptionModel.findOne(where).populate('question');
};

const addQuestionOption = async (optionData) => {
    const option = new QuestionOptionModel(optionData);
    await option.save();

    if (option.question) {
        await SurveyQuestionModel.findByIdAndUpdate(option.question, {
            $addToSet: { options: option._id }
        });
    }

    return option;
};

const updateQuestionOption = async (optionId, updateData) => {
    return QuestionOptionModel.findByIdAndUpdate(optionId, updateData, { new: true });
};

const deleteQuestionOption = async (optionId) => {
    const option = await QuestionOptionModel.findByIdAndDelete(optionId);
    if (!option) {
        return null;
    }

    if (option.question) {
        await SurveyQuestionModel.findByIdAndUpdate(option.question, {
            $pull: { options: optionId }
        });
    }

    return option;
};

module.exports = {
    getQuestionOptions,
    getQuestionOption,
    addQuestionOption,
    updateQuestionOption,
    deleteQuestionOption,
};
