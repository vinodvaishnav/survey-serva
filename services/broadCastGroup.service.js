const BroadcastGroupModel = require('../models/broadCastGroupModel');

const getBroadcastGroups = async (filter = {}, limit = 50, orderBy = 'createdAt', direction = -1) => {
    return BroadcastGroupModel.find(filter)
        .limit(limit)
        .sort({ [orderBy]: direction });
};

const getBroadcastGroup = async (where) => {
    if (!where || Object.keys(where).length === 0) {
        return null;
    }

    return BroadcastGroupModel.findOne(where);
};

const addBroadcastGroup = async (groupData) => {
    const group = new BroadcastGroupModel(groupData);
    await group.save();
    return group;
};

const updateBroadcastGroup = async (groupId, updateData) => {
    return BroadcastGroupModel.findByIdAndUpdate(groupId, updateData, { new: true });
};

const deleteBroadcastGroup = async (groupId) => {
    return BroadcastGroupModel.findByIdAndDelete(groupId);
};

module.exports = {
    getBroadcastGroups,
    getBroadcastGroup,
    addBroadcastGroup,
    updateBroadcastGroup,
    deleteBroadcastGroup,
};
