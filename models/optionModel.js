const mongoose = require('mongoose');

const QuestionOptionSchema = new mongoose.Schema({
    question: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'survey_questions',
        required: true
    },
    optionText: {
        type: String,
        required: true
    },
    weightage: {
        type: Number,
        required: true,
    },
    order: {
        type: Number,
        required: false
    },
}, { timestamps: true });

module.exports = mongoose.model('question_options', QuestionOptionSchema);