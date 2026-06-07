// ============================================================
//  MODELS (Mongoose) - TỐI GIẢN. Đây là phần GÕ THUỘC #1.
//  Nhớ: Schema -> model -> export. Ref để dùng populate().
// ============================================================
const mongoose = require("mongoose");

// --- User -------------------------------------------------
const userSchema = new mongoose.Schema({
  login_name: String,   // dùng để đăng nhập
  password: String,     // để thẳng cho đơn giản (bcrypt là tùy chọn, mục 6)
  first_name: String,
  last_name: String,
  location: String,
  description: String,
  occupation: String,
});

// --- Comment (nhúng trong Photo) --------------------------
// user_id là ref -> populate để lấy tên người bình luận.
const commentSchema = new mongoose.Schema({
  comment: String,
  date_time: { type: Date, default: Date.now },
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});

// --- Photo ------------------------------------------------
const photoSchema = new mongoose.Schema({
  file_name: String,
  date_time: { type: Date, default: Date.now },
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  comments: [commentSchema],
});

const User = mongoose.model("User", userSchema);
const Photo = mongoose.model("Photo", photoSchema);

module.exports = { User, Photo };
