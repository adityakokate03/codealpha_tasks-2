const router = require("express").Router();
const User = require("../models/User");

router.post("/", async(req,res)=>{
  const user = new User(req.body);
  await user.save();
  res.json(user);
});

router.post("/follow/:id", async(req,res)=>{
  const user = await User.findById(req.params.id);
  user.followers.push(req.body.username);
  await user.save();
  res.json("Followed");
});

module.exports = router;
