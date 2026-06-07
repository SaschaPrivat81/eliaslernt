const express = require("express");
const session = require("express-session");
const path = require("path");
require("dotenv").config();

const app = express();
const port = Number(process.env.PORT || 5100);
const publicDir = path.join(__dirname, "public");

const loginUser = process.env.LOGIN_USER;
const loginPassword = process.env.LOGIN_PASSWORD;
const sessionSecret = process.env.SESSION_SECRET;

if (!loginUser || !loginPassword || !sessionSecret) {
  throw new Error("LOGIN_USER, LOGIN_PASSWORD and SESSION_SECRET must be set");
}

app.set("trust proxy", "loopback");
app.use(express.urlencoded({ extended: false }));
app.use(
  session({
    name: "eliaslernt.sid",
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: "auto",
      maxAge: 1000 * 60 * 60 * 12,
    },
  })
);

function requireLogin(req, res, next) {
  if (req.session.authenticated) {
    next();
    return;
  }

  res.redirect("/login");
}

app.get("/login", (req, res) => {
  if (req.session.authenticated) {
    res.redirect("/");
    return;
  }

  res.type("html").send(`<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Elias lernt - Login</title>
  <style>
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; background: #eef4f8; color: #17212b; }
    main { width: min(92vw, 360px); background: #fff; border: 1px solid #d8e2ea; border-radius: 8px; padding: 28px; box-shadow: 0 16px 42px rgba(23,33,43,.12); }
    h1 { margin: 0 0 20px; font-size: 1.35rem; }
    label { display: block; margin: 14px 0 6px; font-size: .92rem; font-weight: 650; }
    input { width: 100%; box-sizing: border-box; border: 1px solid #b8c7d3; border-radius: 6px; padding: 11px 12px; font: inherit; }
    button { width: 100%; margin-top: 20px; border: 0; border-radius: 6px; padding: 12px 14px; font: inherit; font-weight: 700; background: #1f6feb; color: white; cursor: pointer; }
    p { margin: 14px 0 0; min-height: 1.2em; color: #a33; }
  </style>
</head>
<body>
  <main>
    <h1>Elias lernt</h1>
    <form method="post" action="/login">
      <label for="username">Benutzername</label>
      <input id="username" name="username" autocomplete="username" required>
      <label for="password">Passwort</label>
      <input id="password" name="password" type="password" autocomplete="current-password" required>
      <button type="submit">Anmelden</button>
      <p>${req.query.error ? "Login fehlgeschlagen" : ""}</p>
    </form>
  </main>
</body>
</html>`);
});

app.post("/login", (req, res) => {
  const usernameOk = req.body.username === loginUser;
  const passwordOk = req.body.password === loginPassword;

  if (!usernameOk || !passwordOk) {
    res.redirect("/login?error=1");
    return;
  }

  req.session.regenerate((err) => {
    if (err) {
      res.status(500).send("Session error");
      return;
    }

    req.session.authenticated = true;
    res.redirect("/");
  });
});

app.post("/logout", requireLogin, (req, res) => {
  req.session.destroy(() => {
    res.redirect("/login");
  });
});

app.use(requireLogin);
app.use(express.static(publicDir, { index: "index.html" }));

app.listen(port, "127.0.0.1", () => {
  console.log(`Elias lernt listening at http://127.0.0.1:${port}`);
});
