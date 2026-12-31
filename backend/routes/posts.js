const express = require('express'); 
const Post = require('../models/Post'); 
const checkLogin = require('../middleware/checkLogin');
const {producer}=require('../kafka'); 
const router = express.Router(); 
// GET ALL POSTS: newest first, a few at a time (pagination) 
// Example: /api/posts?page=2 
router.get('/', async (req, res) => { 
try { 
const page = Number(req.query.page) || 1; 
const limit = 5; 
const skip = (page - 1) * limit; // how many posts to skip 
const totalPosts = await Post.countDocuments(); 
const posts = await Post.find().sort({ createdAt: -1 }).skip(skip).limit(limit); 
// hasMore tells the frontend if there is another page 
const hasMore = skip + posts.length < totalPosts; 
res.json({ posts, hasMore }); 
} catch (error) { 
res.status(500).json({ message: 'Server error' }); 
} 
}); 
// CREATE POST: text or image or both 
router.post('/', checkLogin, async (req, res) => { 
try { 
const text = req.body.text || ''; 
const image = req.body.image || ''; 
// only one of them is needed, but not both empty 
if (!text.trim() && !image) { 
return res.status(400).json({ message: 'Write something or add an image' }); 
} 
const post = await Post.create({ username: req.username, text: text.trim(), image }); 
res.json(post); 
} catch (error) { 
res.status(500).json({ message: 'Server error' }); 
} 
}); 
// LIKE or UNLIKE a post 
router.put('/:id/like', checkLogin, async (req, res) => { 
try { 
const post = await Post.findById(req.params.id); 
if (!post) { 
return res.status(404).json({ message: 'Post not found' }); 
} 
const alreadyLiked = post.likes.includes(req.username); 
if (alreadyLiked) { 
// remove this username from the likes list 
post.likes = post.likes.filter((name) => name !== req.username); 
} else { 
// add this username to the likes list 
post.likes.push(req.username); 
} 
await post.save(); 
await producer.send({
    topic:'post-liked',
    messages:[{value:JSON.stringify({postId: req.params.id, username:req.username})}]
});
res.json(post); 
} catch (error) { 
res.status(500).json({ message: 'Server error' }); 
} 
}); 
// ADD A COMMENT 
router.post('/:id/comment', checkLogin, async (req, res) => { 
try { 
const text = req.body.text; 
if (!text || !text.trim()) { 
return res.status(400).json({ message: 'Comment cannot be empty' }); 
} 
const post = await Post.findById(req.params.id); 
if (!post) { 
return res.status(404).json({ message: 'Post not found' }); 
} 
post.comments.push({ username: req.username, text: text.trim() }); 
await post.save(); 
res.json(post); 
} catch (error) { 
res.status(500).json({ message: 'Server error' }); 
} 
}); 
module.exports = router;