const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
require("dotenv").config();
const authRoutes = require("./src/routes/authRoutes");

const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());
// Authentication routes
app.use("/api/auth", authRoutes);

// Test API
app.get("/", (req, res) => {
    res.send("SME Business Hub API is running");
});
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
