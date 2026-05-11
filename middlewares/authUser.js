const jwt = require('jsonwebtoken');

const authenticateUser = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader?.split(" ")[1];

    if (!token) {
        return res.status(401).send({
            error: 'Access Denied!'
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_TOKEN);
        req.body.loggedInUser = decoded.user;
        req.userId = decoded.user;
        req.userRole = decoded.role;
        next();
    } catch (err) {
        res.status(401).send({
            error: 'Invalid Token!'
        });
    }
}

module.exports = {
    authenticateUser
}