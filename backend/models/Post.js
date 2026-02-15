const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  text:String,
  likes:Number
});

module.exports = mongoose.model("Post", postSchema);
