const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const bcrypt = require("bcrypt");
const User = require("../models/User");

passport.use(
  new LocalStrategy(
    { usernameField: "email", passwordField: "password" },
    async (email, password, done) => {
      try {
        const user = User.getByEmail(email);
        if (!user) return done(null, false, { message: "Invalid credentials" });

        const ok = await bcrypt.compare(password, user.password);
        if (!ok) return done(null, false, { message: "Invalid credentials" });

        return done(null, user);
      } catch (err) {
        return done(err);
      }
    }
  )
);

// что сохраняем в сессию
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// как восстановить пользователя из сессии
passport.deserializeUser((id, done) => {
  const user = User.getById(Number(id));
  if (!user) return done(null, false);
  done(null, user);
});

module.exports = passport;
