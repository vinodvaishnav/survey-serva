const broadCastGroupService = require('../services/broadCastGroup.service');

const getBroadcastGroups = async (req, res, next) => {
    try {
        const groups = await broadCastGroupService.getBroadcastGroups(req.query);
        res.send({ success: true, data: groups });
    } catch (err) {
        next(err);
    }
};

const getBroadcastGroup = async (req, res, next) => {
    try {
        const group = await broadCastGroupService.getBroadcastGroup({ _id: req.params.groupId });
        if (!group) {
            return res.status(404).send({ success: false, message: 'Broadcast group not found.' });
        }
        res.send({ success: true, data: group });
    } catch (err) {
        next(err);
    }
};

const addBroadcastGroup = async (req, res, next) => {
    try {
        req.body.createdBy = req.userId;
        const group = await broadCastGroupService.addBroadcastGroup(req.body);
        res.status(201).send({ success: true, data: group });
    } catch (err) {
        next(err);
    }
};

const updateBroadcastGroup = async (req, res, next) => {
    try {
        const updatedGroup = await broadCastGroupService.updateBroadcastGroup(req.params.groupId, req.body);
        if (!updatedGroup) {
            return res.status(404).send({ success: false, message: 'Broadcast group not found.' });
        }
        res.send({ success: true, data: updatedGroup });
    } catch (err) {
        next(err);
    }
};

const deleteBroadcastGroup = async (req, res, next) => {
    try {
        const deletedGroup = await broadCastGroupService.deleteBroadcastGroup(req.params.groupId);
        if (!deletedGroup) {
            return res.status(404).send({ success: false, message: 'Broadcast group not found.' });
        }
        res.send({ success: true, message: 'Broadcast group deleted.' });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    getBroadcastGroups,
    getBroadcastGroup,
    addBroadcastGroup,
    updateBroadcastGroup,
    deleteBroadcastGroup,
};
