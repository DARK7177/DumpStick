const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({ msg: "Access denied. No token provided." });
        }

        // Expecting: Bearer <token>
        const token = authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({ msg: "Invalid token format" });
        }

        const verified = jwt.verify(token, process.env.JWT_SECRET);

        req.teacher = verified;
        next();

    } catch (err) {
        res.status(401).json({ msg: "Invalid or expired token" });
    }
};
