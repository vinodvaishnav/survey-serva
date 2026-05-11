const validateRequest = (rules = {}) => {
    return (req, res, next) => {
        const errors = [];
        const payload = req.body;

        if (rules.required && Array.isArray(rules.required)) {
            rules.required.forEach(field => {
                if (payload[field] === undefined || payload[field] === null || payload[field] === '') {
                    errors.push(`${field} is required.`);
                }
            });
        }

        if (rules.enums) {
            Object.entries(rules.enums).forEach(([field, validValues]) => {
                if (payload[field] !== undefined && !validValues.includes(payload[field])) {
                    errors.push(`${field} must be one of: ${validValues.join(', ')}.`);
                }
            });
        }

        if (errors.length) {
            return res.status(400).send({ success: false, errors });
        }

        next();
    };
};

module.exports = validateRequest;
