const mongoose = require('mongoose');

const SurveySectionSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: false
    },
    survey: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'surveys',
        required: true
    },
    order: {
        type: Number,
        required: false
    }
}, { timestamps: true });

module.exports = mongoose.model('survey_sections', SurveySectionSchema);