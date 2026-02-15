const router = require("express").Router();
const Post = require("../models/Post");

router.post("/", async(req,res)=>{
  const post = new Post({text:req.body.text,likes:0});
  await post.save();
  res.json(post);
});

router.get("/", async(req,res)=>{
  const posts = await Post.find();
  res.json(posts);
});

router.post("/like/:id", async(req,res)=>{
  const post = await Post.findById(req.params.id);
  post.likes++;
  await post.save();
  res.json("Liked");
});

module.exports = router;
