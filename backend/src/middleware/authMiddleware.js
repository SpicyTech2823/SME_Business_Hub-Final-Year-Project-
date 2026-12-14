const jwt = require("jsonwebtoken");

// Verify JWT
exports.verifyToken = (req, res, next) => {
    try {
        const token = req.cookies.token; // Assuming the token is stored in a cookie named "token"

        if (!token) {
            return res.status(401).json({
                message: "Unauthorized. Please login."
            });
        }
        // Verify the token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

// Check user role
exports.authorizeRoles = (...roles) => {
    return (req, res, next) => {

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                message: "You do not have permission"
            });
        }

        next();
    };
};