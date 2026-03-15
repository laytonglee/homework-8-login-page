const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const session = require("express-session");

const app = express();
const PORT = 3000;

// ─── Secret for signing cookies & sessions ──────────────────────────────
const SECRET = "x9$kL!mQ7#rW2&vZ0^pN5*jT8@bF3dH";

// ─── Predefined Users ───────────────────────────────────────────────────
const users = {
  admin: {
    username: "admin",
    password: "password123",
    fullName: "System Administrator",
    email: "admin@university.edu",
    bio: "Managing the campus network infrastructure.",
  },
  student_dev: {
    username: "student_dev",
    password: "dev_password",
    fullName: "Jane Developer",
    email: "jane.d@student.edu",
    bio: "Full-stack enthusiast and coffee drinker.",
  },
};

// ─── View Engine ─────────────────────────────────────────────────────────
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));

// ─── Middleware ──────────────────────────────────────────────────────────
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser(SECRET));
app.use(
  session({
    secret: SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true },
  })
);

// ─── Theme Middleware (runs on every request) ────────────────────────────
app.use((req, res, next) => {
  const theme = req.signedCookies.theme || "light";
  res.locals.theme = theme;
  res.locals.isDark = theme === "dark";
  next();
});

// ─── Auth Middleware ─────────────────────────────────────────────────────
function authMiddleware(req, res, next) {
  if (req.session.user) {
    return next();
  }
  res.redirect("/login");
}

// ─── Routes ──────────────────────────────────────────────────────────────

// Root — redirect to profile (or login if unauthenticated)
app.get("/", (req, res) => {
  res.redirect("/profile");
});

// GET /login
app.get("/login", (req, res) => {
  if (req.session.user) {
    return res.redirect("/profile");
  }
  const error = req.query.error || null;
  res.render("login", { error, layout: "layout" });
});

// POST /login
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const user = users[username];

  if (user && user.password === password) {
    req.session.user = {
      username: user.username,
      fullName: user.fullName,
      email: user.email,
      bio: user.bio,
    };
    return res.redirect("/profile");
  }

  res.redirect("/login?error=Invalid username or password");
});

// GET /logout
app.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("connect.sid");
    res.redirect("/login");
  });
});

// GET /profile (protected)
app.get("/profile", authMiddleware, (req, res) => {
  res.render("profile", { user: req.session.user, layout: "layout" });
});

// GET /toggle-theme
app.get("/toggle-theme", (req, res) => {
  const current = req.signedCookies.theme || "light";
  const next = current === "light" ? "dark" : "light";

  res.cookie("theme", next, {
    signed: true,
    httpOnly: true,
    maxAge: 365 * 24 * 60 * 60 * 1000, // 1 year
  });

  res.redirect("back");
});

// ─── Start Server ────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
