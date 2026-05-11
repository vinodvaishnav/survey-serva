const ROLES = require('../constants/roles');

const authorizeAdmin = (req, res, next) => {
    if (req.userRole !== ROLES.ADMIN) {
        return res.status(403).send({
            success: false,
            message: 'Admin access required.'
        });
    }

    next();
};

module.exports = authorizeAdmin;
