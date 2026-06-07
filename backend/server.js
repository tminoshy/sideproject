// ============================================================
//  SERVER - Express + MongoDB. ĐÂY LÀ FILE QUAN TRỌNG NHẤT.
//  Thứ tự gõ trong phòng thi: (1) boilerplate -> (2) connect
//  -> (3) GET /user/list, /user/:id -> (4) /photosOfUser/:id
//  -> (5) register/login/logout + requireLogin.
// ============================================================
const express = require("express");
const session = require("express-session");
const cors = require("cors");
const path = require("path");
const mongoose = require("mongoose");
const { User, Photo } = require("./db/models");

const MONGO_URL =
  process.env.MONGO_URL || "mongodb://127.0.0.1:27017/photoapp";

const app = express();

// --- (1) Middleware nền ----------------------------------
app.use(express.json()); // đọc req.body JSON
app.use(
  cors({ origin: "http://localhost:3000", credentials: true }) // cho FE gửi cookie
);
app.use(
  session({
    secret: "photo-secret",
    resave: false,
    saveUninitialized: false,
  })
);
// Phục vụ ảnh: http://localhost:8080/images/<file_name>
app.use("/images", express.static(path.join(__dirname, "../photo-sharing-v1/src/images")));

// --- (2) Kết nối MongoDB ---------------------------------
mongoose
  .connect(MONGO_URL)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Mongo error:", err.message));

// --- (5) Middleware chặn chưa đăng nhập (mục 5) ----------
// Bật bằng cách bỏ comment dòng app.use(requireLogin) bên dưới.
function requireLogin(req, res, next) {
  if (!req.session.user) {
    return res.status(401).json({ message: "Chưa đăng nhập" });
  }
  next();
}

// ---- AUTH (mục 5) ----
app.post("/admin/login", async (req, res) => {
  const { login_name, password } = req.body;
  const user = await User.findOne({ login_name });
  if (!user || user.password !== password) {
    return res.status(400).json({ message: "Sai tài khoản hoặc mật khẩu" });
  }
  req.session.user = { _id: user._id, first_name: user.first_name };
  res.json(req.session.user);
});

app.post("/admin/logout", (req, res) => {
  req.session.destroy(() => res.json({ message: "Đã đăng xuất" }));
});

app.post("/user", async (req, res) => {
  const { login_name, password, first_name, last_name } = req.body;
  if (!login_name || !password || !first_name || !last_name) {
    return res.status(400).json({ message: "Thiếu trường bắt buộc" });
  }
  const existed = await User.findOne({ login_name });
  if (existed) return res.status(400).json({ message: "login_name đã tồn tại" });
  const user = await User.create(req.body);
  res.json({ login_name: user.login_name, _id: user._id });
});

// Bật xác thực cho mọi route phía dưới (mục 5). Mặc định TẮT để
// demo list/detail/photos chạy ngay (golden path mục 1-4).
// app.use(requireLogin);

// --- (3) Users -------------------------------------------
app.get("/user/list", async (req, res) => {
  const users = await User.find({}, "_id first_name last_name");
  res.json(users);
});

app.get("/user/:id", async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(400).json({ message: "Không tìm thấy user" });
  res.json(user);
});

// --- (4) Photos của 1 user (populate tên người bình luận) ---
app.get("/photosOfUser/:id", async (req, res) => {
  const photos = await Photo.find({ user_id: req.params.id }).populate(
    "comments.user_id",
    "_id first_name last_name"
  );
  res.json(photos);
});

// --- (6, tùy chọn) Thêm comment vào ảnh ------------------
app.post("/commentsOfPhoto/:photo_id", async (req, res) => {
  const { comment } = req.body;
  if (!comment) return res.status(400).json({ message: "Comment rỗng" });
  const photo = await Photo.findById(req.params.photo_id);
  photo.comments.push({
    comment,
    user_id: req.session.user ? req.session.user._id : req.body.user_id,
  });
  await photo.save();
  res.json(photo);
});

// --- Listen ----------------------------------------------
app.listen(8080, () => console.log("Server listening on 8080"));
