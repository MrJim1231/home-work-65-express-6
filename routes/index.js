const express = require("express");
const router = express.Router();

// API Routes
const indexRoutes = require("./indexRoutes");
const userRoutes = require("./userRoutes");
const articleRoutes = require("./articleRoutes");
const themeRoutes = require("./themeRoutes");
const authRoutes = require("./authRoutes");
const profileRoutes = require("./profileRoutes");

// Passport Routes
const passportAuthRoutes = require("./passportAuthRoutes");
const protectedRoutes = require("./protectedRoutes");

// HTML Pages (Views Routes)
const userPages = require("../viewsRoutes/userPages");
const articlePages = require("../viewsRoutes/articlePages");

// =======================
// Route Mounting
// =======================

// Main / Index
router.use("/", indexRoutes);

// API (JWT)
router.use("/api/users", userRoutes);
router.use("/api/articles", articleRoutes);
router.use("/api/auth", authRoutes);
router.use("/api/profile", profileRoutes);

// Cookies / Theme
router.use("/theme", themeRoutes);

// Passport Auth (Session)
router.use("/auth", passportAuthRoutes);
router.use("/protected", protectedRoutes);

// HTML pages
router.use("/users", userPages);
router.use("/articles", articlePages);

module.exports = router;
