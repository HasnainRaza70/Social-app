const mongoose = require('mongoose'); 
// This is the shape of one post in the posts collection. 
// Likes and comments live inside the post, so we need only two collections. 
const postSchema = new mongoose.Schema( 
{ 
username: String, 
text: { type: String, default: '' }, 
image: { type: String, default: '' }, 
// a list of usernames who liked this post 
likes: { type: [String], default: [] }, 
// a list of comments, each with a username and the comment text 
comments: { 
type: [{ username: String, text: String }], 
default: [], 
}, 
}, 
{ timestamps: true } // adds createdAt so we can sort new posts first 
); 
module.exports = mongoose.model('Post', postSchema);