import { useState } from 'react'; 
import { Paper, Box, Avatar, Typography, IconButton, TextField, Button, Divider } from '@mui/material'; 
import FavoriteIcon from '@mui/icons-material/Favorite'; 
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'; 
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubble';
import api from '../api'; 
export default function PostCard({ post, user, replacePost }) { 
const [showComments, setShowComments] = useState(false); 
const [commentText, setCommentText] = useState(''); 
// did the current user already like this post? 
const isLiked = post.likes.includes(user.username); 
// Click like: ask the server, then show the new post it sends back. 
async function handleLike() { 
try { 
const response = await api.put('/posts/' + post._id + '/like'); 
replacePost(response.data); 
} catch (err) { 
alert('Could not like the post'); 
} 
} 
async function handleComment() { 
if (!commentText.trim()) return; 
try { 
const response = await api.post('/posts/' + post._id + '/comment', { 
text: commentText }); 
replacePost(response.data); 
setCommentText(''); 
} catch (err) { 
alert('Could not add the comment'); 
} 
} 
// turn the date into something like "5 min ago" 
function timeAgo(date) { 
const minutes = Math.floor((Date.now() - new Date(date)) / 60000); 
if (minutes < 1) return 'just now'; 
if (minutes < 60) return minutes + ' min ago'; 
const hours = Math.floor(minutes / 60); 
if (hours < 24) return hours + ' hr ago'; 
return Math.floor(hours / 24) + ' day ago'; 
} 
return ( 
<Paper sx={{ p: 2, mb: 3, border: '1px solid #1f2937' }}> 
{/* who posted and when */} 
<Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}> 
<Avatar sx={{ bgcolor: 'primary.main' }}>
{post.username[0].toUpperCase()}</Avatar> 
<Box> 
<Typography fontWeight={700}>{post.username}</Typography> 
<Typography variant="caption" color="text.secondary">
{timeAgo(post.createdAt)}</Typography> 
</Box> 
</Box> 
{/* the post text and image */} 
{post.text && <Typography sx={{ mb: 1.5, whiteSpace: 'pre-wrap' }}>
{post.text}</Typography>} 
{post.image && <img src={post.image} alt="post" style={{ width: '100%', 
borderRadius: 12, marginBottom: 8 }} />} 
{/* like and comment buttons with counts */} 
<Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}> 
<IconButton onClick={handleLike} color={isLiked ? 'error' : 
'default'}> 
{isLiked ? <FavoriteIcon /> : <FavoriteBorderIcon />} 
</IconButton> 
<Typography variant="body2">{post.likes.length}</Typography> 

<IconButton onClick={() => setShowComments(!showComments)}> 
<ChatBubbleOutlineIcon /> 
</IconButton> 
<Typography variant="body2">{post.comments.length}</Typography> 
</Box> 
{/* names of people who liked */} 
{post.likes.length > 0 && ( 
<Typography variant="caption" color="text.secondary">Liked by 
{post.likes.join(', ')}</Typography> 
)} 
{/* comments section, shown only when opened */} 
{showComments && ( 
<Box sx={{ mt: 1 }}> 
<Divider sx={{ mb: 1.5 }} /> 
{post.comments.map((comment) => ( 
<Typography key={comment._id} variant="body2" sx={{ mb: 1 }}> 
<b>{comment.username}</b> {comment.text} 
</Typography> 
))} 
<Box sx={{ display: 'flex', gap: 1, mt: 1 }}> 
<TextField fullWidth size="small" placeholder="Write a 
comment..." value={commentText} onChange={(e) => 
setCommentText(e.target.value)} /> 
<Button variant="contained" onClick={handleComment}>Send</Button> 
</Box> 
</Box> 
)} 
</Paper> 
); 
}