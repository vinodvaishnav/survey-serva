const express = require('express');
const {
    getBroadcastGroups,
    getBroadcastGroup,
    addBroadcastGroup,
    updateBroadcastGroup,
    deleteBroadcastGroup,
} = require('../controllers/broadCastGroupController');
const { authenticateUser } = require('../middlewares/authUser');
const authorizeAdmin = require('../middlewares/authorizeAdmin');
const validateRequest = require('../middlewares/validateRequest');

const broadcastGroupRouter = express.Router();

broadcastGroupRouter.use((req, res, next) => {
    next();
});

broadcastGroupRouter.get('/', getBroadcastGroups);
broadcastGroupRouter.get('/:groupId', getBroadcastGroup);
broadcastGroupRouter.post(
    '/',
    authenticateUser,
    authorizeAdmin,
    validateRequest({ required: ['title'] }),
    addBroadcastGroup
);
broadcastGroupRouter.put('/:groupId', authenticateUser, authorizeAdmin, updateBroadcastGroup);
broadcastGroupRouter.delete('/:groupId', authenticateUser, authorizeAdmin, deleteBroadcastGroup);

module.exports = broadcastGroupRouter;
