const mongoose = require('mongoose');
const SurveySchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: false,
        },
        status: {
            type: String,
            enum: ['active', 'inactive', 'closed'],
            default: 'inactive'
        },
        heroImage: {
            type: String,
            required: false,
            default: 'https://via.placeholder.com/150',
            get: v => v === undefined ? 'https://via.placeholder.com/150' : v
        },
        broadCast: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'broadcast_groups',
            required: false
        },
        startDate: {
            type: Date,
            required: false,
        },
        endDate: {
            type: Date,
            required: false,
        },
        questions: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'survey_questions'
        }],
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'users',
            required: true
        }
    },
    { toJSON: { getters: true }, toObject: { getters: true }, timestamps: true }
);

// @TODO: Add pre and post hooks.

module.exports = mongoose.model('surveys', SurveySchema);