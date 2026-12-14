const express = require("express");
const router = express.Router();
const {register, login, logout} = require("../controllers/authController");
const {verifyToken, authorizeRoles} = require("../middleware/authMiddleware");


// Register a new user
router.post("/register", register);
// Login a user
router.post("/login", login);
// Logout
router.post("/logout", logout);
// Get currently logged-in user
router.get("/me", verifyToken, async (req, res) => {
    const pool = require("../config/db");

    const [users] = await pool.query(
        `SELECT id, full_name, email, phone, role, status
         FROM users WHERE id = ?`,
        [req.user.id]
    );

    if (!users.length) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.json({
        user: users[0]
    });
});
module.exports = router;
