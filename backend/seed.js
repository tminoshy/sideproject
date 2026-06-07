// ============================================================
//  SEED - nạp dữ liệu mẫu vào MongoDB. Chạy 1 lần: node seed.js
//  (Trong phòng thi: DB đã seed sẵn trên Atlas, KHÔNG cần chạy lại.)
// ============================================================
const mongoose = require("mongoose");
const { User, Photo } = require("./db/models");

const MONGO_URL =
  process.env.MONGO_URL || "mongodb://127.0.0.1:27017/photoapp";

// Giữ nguyên _id gốc (chuỗi 24 hex = ObjectId hợp lệ) để ref khớp nhau.
const U = {
  im: "57231f1a30e4351f4e9f4bd7",
  er: "57231f1a30e4351f4e9f4bd8",
  pt: "57231f1a30e4351f4e9f4bd9",
  rk: "57231f1a30e4351f4e9f4bda",
  al: "57231f1a30e4351f4e9f4bdb",
  jo: "57231f1a30e4351f4e9f4bdc",
};

const users = [
  { _id: U.im, login_name: "ian", password: "weak", first_name: "Ian", last_name: "Malcolm", location: "Austin, TX", description: "Should've stayed in the car.", occupation: "Mathematician" },
  { _id: U.er, login_name: "ellen", password: "weak", first_name: "Ellen", last_name: "Ripley", location: "Nostromo", description: "Lvl 6 rating. Pilot.", occupation: "Warrant Officer" },
  { _id: U.pt, login_name: "peregrin", password: "weak", first_name: "Peregrin", last_name: "Took", location: "Gondor", description: "Many paths to tread.", occupation: "Thain" },
  { _id: U.rk, login_name: "rey", password: "weak", first_name: "Rey", last_name: "Kenobi", location: "D'Qar", description: "Excited to be here!", occupation: "Rebel" },
  { _id: U.al, login_name: "april", password: "weak", first_name: "April", last_name: "Ludgate", location: "Pawnee, IN", description: "Witch", occupation: "Animal Control" },
  { _id: U.jo, login_name: "john", password: "weak", first_name: "John", last_name: "Ousterhout", location: "Stanford, CA", description: "CS142!", occupation: "Professor" },
];

const photos = [
  { file_name: "ouster.jpg", date_time: "2012-08-30 10:44:23", user_id: U.jo,
    comments: [
      { comment: "Learning new languages is hard... easy to forget a </div>!", user_id: U.jo, date_time: "2012-09-02 14:01:00" },
      { comment: "Does long text wrap properly from line to line?", user_id: U.jo, date_time: "2013-09-06 14:02:00" },
    ] },
  { file_name: "malcolm2.jpg", date_time: "2009-09-13 20:00:00", user_id: U.im,
    comments: [
      { comment: "Life finds a way.", user_id: U.im, date_time: "2009-09-14 18:07:00" },
    ] },
  { file_name: "malcolm1.jpg", date_time: "2009-09-13 20:05:03", user_id: U.im, comments: [] },
  { file_name: "ripley1.jpg", date_time: "2013-11-18 18:02:00", user_id: U.er, comments: [] },
  { file_name: "ripley2.jpg", date_time: "2013-09-20 17:30:00", user_id: U.er,
    comments: [
      { comment: "Did IQs just drop sharply while I was away?", user_id: U.er, date_time: "2013-11-28 17:45:13" },
    ] },
  { file_name: "kenobi1.jpg", date_time: "2009-07-10 16:02:49", user_id: U.rk, comments: [] },
  { file_name: "kenobi2.jpg", date_time: "2010-03-18 23:48:00", user_id: U.rk,
    comments: [
      { comment: "Great form. Got any tips?", user_id: U.er, date_time: "2013-11-02 14:07:00" },
      { comment: "Let's meet up when I get back! :)", user_id: U.rk, date_time: "2013-11-02 14:09:15" },
    ] },
  { file_name: "kenobi3.jpg", date_time: "2010-08-30 14:26:00", user_id: U.rk,
    comments: [
      { comment: "Made a new friend today!", user_id: U.rk, date_time: "2010-09-06 13:59:33" },
    ] },
  { file_name: "took1.jpg", date_time: "2013-12-03 09:02:00", user_id: U.pt,
    comments: [
      { comment: "Which one are you?", user_id: U.al, date_time: "2016-01-04 02:00:01" },
      { comment: "The tall one.", user_id: U.pt, date_time: "2016-01-04 02:04:01" },
    ] },
  { file_name: "took2.jpg", date_time: "2013-12-03 09:03:00", user_id: U.pt,
    comments: [
      { comment: "You haven't heard of second breakfast?", user_id: U.pt, date_time: "2013-12-04 13:12:00" },
    ] },
  { file_name: "ludgate1.jpg", date_time: "2013-09-04 09:16:32", user_id: U.al,
    comments: [
      { comment: "Beautiful yet cold and aloof. Loner.", user_id: U.al, date_time: "2013-09-04 10:14:32" },
    ] },
  { file_name: "kenobi4.jpg", date_time: "2008-10-16 17:12:28", user_id: U.rk,
    comments: [
      { comment: "Wouldn't get anywhere without this beauty!", user_id: U.rk, date_time: "2008-10-16 18:04:55" },
    ] },
];

async function seed() {
  await mongoose.connect(MONGO_URL);
  await User.deleteMany({});
  await Photo.deleteMany({});
  await User.insertMany(users);
  await Photo.insertMany(photos);
  console.log("Seed xong:", users.length, "users,", photos.length, "photos");
  await mongoose.disconnect();
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
