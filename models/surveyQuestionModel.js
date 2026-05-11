const mongoose = require('mongoose');

const SurveyQuestionSchema = new mongoose.Schema({
    survey: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'surveys',
        required: true
    },
    surveySection: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'survey_sections',
        required: true
    },
    question: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: false
    },
    questionType: {
        type: String,
        enum: ['text', 'multiple_choice', 'checkbox'],
        required: true
    },
    order: {
        type: Number,
        required: false
    },
    options: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'question_options'
    }],
}, { timestamps: true });

module.exports = mongoose.model('survey_questions', SurveyQuestionSchema);