require("dotenv").config(); // 🔹 ENV В САМОМ ВЕРХУ

const express = require("express");
const session = require("express-session");
const mongoose = require("mongoose");
const morgan = require("morgan");
const path = require("path");
const cookieParser = require("cookie-parser");

// 🔐 Passport
const passport = require("./config/passport");

// Swagger UI
const { swaggerUi, swaggerDocument } = require("./swagger");

// Consolidated Routes
const allRoutes = require("./routes/index");

// middleware
const errorHandler = require("./middlewares/errorHandler");

// =======================
// create app
// =======================
const app = express();

// =======================
// database connection
// =======================
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/home-work-64";

mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// =======================
// base middlewares
// =======================
app.use(express.json());
app.use(morgan("dev"));
app.use(cookieParser());

// static files + favicon
app.use(express.static(path.join(__dirname, "public")));

// =======================
// sessions (Passport)
// =======================
app.use(
  session({
    name: process.env.SESSION_NAME || "sid",
    secret: process.env.SESSION_SECRET || "default_secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 24 * 7, // 7 дней
    },
  })
);

// =======================
// passport init
// =======================
app.use(passport.initialize());
app.use(passport.session());

// =======================
// template engines
// =======================
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "pug");
app.engine("ejs", require("ejs").__express);

// =======================
// Swagger
// =======================
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// =======================
// routes
// =======================

app.use("/", allRoutes);

// =======================
// 404
// =======================
app.use((req, res) => {
  res.status(404).send("Route not found");
});

// =======================
// error handler
// =======================
app.use(errorHandler);

// =======================
// start server
// =======================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📘 Swagger Docs: http://localhost:${PORT}/docs`);
});
