const optionService = require('../services/option.service');

const getQuestionOptions = async (req, res, next) => {
    try {
        const filter = { ...req.query };
        const options = await optionService.getQuestionOptions(filter);
        res.send({ success: true, data: options });
    } catch (err) {
        next(err);
    }
};

const getQuestionOption = async (req, res, next) => {
    try {
        const option = await optionService.getQuestionOption({ _id: req.params.optionId });
        if (!option) {
            return res.status(404).send({ success: false, message: 'Question option not found.' });
        }
        res.send({ success: true, data: option });
    } catch (err) {
        next(err);
    }
};

const addQuestionOption = async (req, res, next) => {
    try {
        const option = await optionService.addQuestionOption(req.body);
        res.status(201).send({ success: true, data: option });
    } catch (err) {
        next(err);
    }
};

const updateQuestionOption = async (req, res, next) => {
    try {
        const updatedOption = await optionService.updateQuestionOption(req.params.optionId, req.body);
        if (!updatedOption) {
            return res.status(404).send({ success: false, message: 'Question option not found.' });
        }
        res.send({ success: true, data: updatedOption });
    } catch (err) {
        next(err);
    }
};

const deleteQuestionOption = async (req, res, next) => {
    try {
        const deletedOption = await optionService.deleteQuestionOption(req.params.optionId);
        if (!deletedOption) {
            return res.status(404).send({ success: false, message: 'Question option not found.' });
        }
        res.send({ success: true, message: 'Question option deleted.' });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    getQuestionOptions,
    getQuestionOption,
    addQuestionOption,
    updateQuestionOption,
    deleteQuestionOption,
};
