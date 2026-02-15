const router = require("express").Router();
const Comment = require("../models/Comment");

router.post("/", async(req,res)=>{
  const c = new Comment(req.body);
  await c.save();
  res.json(c);
});

module.exports = router;
