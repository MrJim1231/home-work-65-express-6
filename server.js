require("dotenv").config(); // 🔹 ENV В САМОМ ВЕРХУ

const express = require("express");
const session = require("express-session");
const morgan = require("morgan");
const path = require("path");
const cookieParser = require("cookie-parser");

// 🔐 Passport
const passport = require("./config/passport");

// Swagger UI
const { swaggerUi, swaggerDocument } = require("./swagger");

// API routes
const indexRoutes = require("./routes/indexRoutes");
const userRoutes = require("./routes/userRoutes");
const articleRoutes = require("./routes/articleRoutes");

// HTML pages
const userPages = require("./viewsRoutes/userPages");
const articlePages = require("./viewsRoutes/articlePages");

// cookies (theme)
const themeRoutes = require("./routes/themeRoutes");

// 🔐 JWT routes (ОСТАВЛЯЕМ)
const authRoutes = require("./routes/authRoutes");
const profileRoutes = require("./routes/profileRoutes");

// 🔐 Passport routes (НОВОЕ)
const passportAuthRoutes = require("./routes/passportAuthRoutes");
const protectedRoutes = require("./routes/protectedRoutes");

// middleware
const errorHandler = require("./middlewares/errorHandler");

// =======================
// create app
// =======================
const app = express();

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
    secret: process.env.SESSION_SECRET,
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

// main page
app.use("/", indexRoutes);

// API (JWT)
app.use("/api/users", userRoutes);
app.use("/api/articles", articleRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);

// cookies (theme)
app.use("/theme", themeRoutes);

// 🔐 Passport auth (SESSION)
app.use("/auth", passportAuthRoutes); // /auth/register /login /logout
app.use("/protected", protectedRoutes); // protected via passport session

// HTML pages
app.use("/users", userPages);
app.use("/articles", articlePages);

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
