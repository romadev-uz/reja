const express = require("express");
const crypto = require("crypto");
const { promisify } = require("util");
const client = require("./server");

const router = express.Router();
const scrypt = promisify(crypto.scrypt);
const prepareLoginDatabase = require("./login-storage");

// Saytni brauzerda ochadigan manzilingiz:
const ORIGIN = "http://localhost:3002";

const COOKIE = "reja_login";
const DAY = 24 * 60 * 60 * 1000;

const SCRYPT_OPTIONS = {
  N: 32768,
  r: 8,
  p: 3,
  maxmem: 64 * 1024 * 1024,
};

// Mavjud ulanish orqali boshqa database'ni tanlaymiz.
const db = client.db("login_page");
const users = db.collection("data");
const sessions = db.collection("sessions");
const limits = db.collection("login_limits");

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: ORIGIN.startsWith("https://"),
  path: "/login",
};

// Express 4 uchun async xatolarni ushlash.
const run = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

const digest = (value) =>
  crypto.createHash("sha256").update(value).digest("hex");

function render(res, mode, error = "", status = 200, message = "") {
  return res.status(status).render("reja-login", {
    mode,
    error,
    message,
  });
}

function readToken(req) {
  const part = (req.headers.cookie || "")
    .split(";")
    .map((value) => value.trim())
    .find((value) => value.startsWith(COOKIE + "="));

  const token = part ? part.slice(COOKIE.length + 1) : "";

  return /^[a-f0-9]{64}$/.test(token) ? token : "";
}

// Indexlar birinchi /login so‘rovida tayyorlanadi.
let ready;

router.use(
  run(async (req, res, next) => {
    res.set("Cache-Control", "no-store");

    if (!ready) {
      ready = prepareLoginDatabase(db);
    }

    await ready;
    next();
  }),
);

// Formaning o‘z saytimizdan yuborilganini tekshiramiz.
router.use((req, res, next) => {
  if (req.method === "POST" && req.get("origin") !== ORIGIN) {
    return res.status(403).send("Sayt manzili ORIGIN bilan mos emas.");
  }

  next();
});

// Bir IP uchun 15 daqiqalik davrda 20 ta urinish.
const limitAttempts = run(async (req, res, next) => {
  const windowMs = 15 * 60 * 1000;
  const windowId = Math.floor(Date.now() / windowMs);

  const result = await limits.findOneAndUpdate(
    {
      _id: digest(req.ip + ":" + windowId),
    },
    {
      $inc: { count: 1 },
      $setOnInsert: {
        expiresAt: new Date((windowId + 1) * windowMs),
      },
    },
    {
      upsert: true,
      returnOriginal: false,
    },
  );

  if (result.value.count > 20) {
    return res
      .status(429)
      .send("Urinishlar ko‘paydi. 15 daqiqadan keyin qayta urinib ko‘ring.");
  }

  next();
});

function input(req) {
  const { username, password } = req.body;

  if (typeof username !== "string" || typeof password !== "string") {
    return null;
  }

  const name = username.trim().toLowerCase();

  if (!/^[a-z0-9_]{3,30}$/.test(name)) {
    return null;
  }

  if (password.length < 12 || password.length > 128) {
    return null;
  }

  return { username: name, password };
}

// GET /login
router.get("/", (req, res) => {
  render(
    res,
    "login",
    "",
    200,
    req.query.registered === "1" ? "Akkaunt yaratildi. Endi kiring." : "",
  );
});

// GET /login/register
router.get("/register", (req, res) => {
  render(res, "register");
});

// POST /login/register
router.post(
  "/register",
  limitAttempts,
  run(async (req, res) => {
    const data = input(req);

    if (!data) {
      return render(
        res,
        "register",
        "Username 3–30 ta harf, raqam yoki _. Parol 12–128 belgi bo‘lsin.",
        400,
      );
    }

    const salt = crypto.randomBytes(16).toString("hex");

    const hash = await scrypt(data.password, salt, 64, SCRYPT_OPTIONS);

    try {
      await users.insertOne({
        name: data.username,
        password: salt + ":" + hash.toString("hex"),
        user_id: crypto.randomBytes(12).toString("hex"),
      });
    } catch (err) {
      if (err.code === 11000) {
        return render(res, "register", "Bu username band.", 409);
      }

      throw err;
    }

    res.redirect(303, "/login?registered=1");
  }),
);

// POST /login
router.post(
  "/",
  limitAttempts,
  run(async (req, res) => {
    const data = input(req);

    if (!data) {
      return render(
        res,
        "login",
        "Username yoki parol formati noto‘g‘ri.",
        400,
      );
    }

    const user = await users.findOne({
      name: data.username,
    });

    // Topilmagan user uchun ham hash hisoblanadi.
    const stored = user
      ? user.password
      : "0".repeat(32) + ":" + "0".repeat(128);

    const [salt, expected] = stored.split(":");

    const hash = await scrypt(data.password, salt, 64, SCRYPT_OPTIONS);

    const expectedBuffer = Buffer.from(expected, "hex");

    const valid =
      expectedBuffer.length === hash.length &&
      crypto.timingSafeEqual(hash, expectedBuffer);

    if (!user || !valid) {
      return render(res, "login", "Username yoki parol noto‘g‘ri.", 401);
    }

    // Avvalgi session bo‘lsa, almashtiramiz.
    const previous = readToken(req);

    if (previous) {
      await sessions.deleteOne({
        _id: digest(previous),
      });
    }

    const token = crypto.randomBytes(32).toString("hex");

    await sessions.insertOne({
      _id: digest(token),
      userId: user._id,
      expiresAt: new Date(Date.now() + DAY),
    });

    res.cookie(COOKIE, token, {
      ...cookieOptions,
      maxAge: DAY,
    });

    res.redirect(303, "/login/account");
  }),
);

// GET /login/account
router.get(
  "/account",
  run(async (req, res) => {
    const token = readToken(req);

    if (!token) {
      return res.redirect("/login");
    }

    const session = await sessions.findOne({
      _id: digest(token),
      expiresAt: { $gt: new Date() },
    });

    if (!session) {
      return res.redirect("/login");
    }

    const user = await users.findOne({
      _id: session.userId,
    });

    if (!user) {
      return res.redirect("/login");
    }

    res.render("reja-account", {
      username: user.name,
    });
  }),
);

// POST /login/logout
router.post(
  "/logout",
  run(async (req, res) => {
    const token = readToken(req);

    if (token) {
      await sessions.deleteOne({
        _id: digest(token),
      });
    }

    res.clearCookie(COOKIE, cookieOptions);
    res.redirect(303, "/login");
  }),
);

// Faqat yangi login routerining xatolari.
router.use((err, req, res, next) => {
  if (res.headersSent) return next(err);

  console.error("Login xatosi:", err.name);

  res
    .status(500)
    .send(
      "Login xizmatida xatolik. Database ulanishi va huquqlarini tekshiring.",
    );
});

module.exports = router;
