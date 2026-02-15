const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username:String,
  followers:[String]
});

module.exports = mongoose.model("User", userSchema);
