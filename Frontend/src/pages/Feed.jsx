import { useEffect, useState } from 'react'; 
import { Box, Container, Typography, Button, AppBar, Toolbar } from 
'@mui/material'; 
import api from '../api'; 
import CreatePost from '../components/CreatePost'; 
import PostCard from '../components/PostCard'; 
export default function Feed({ user, logout }) { 
const [posts, setPosts] = useState([]); 
const [page, setPage] = useState(1); 
const [hasMore, setHasMore] = useState(false); 
const [loading, setLoading] = useState(true); 
// Get one page of posts from the backend. 
async function loadPosts(pageNumber) { 
setLoading(true); 
try { 
const response = await api.get('/posts?page=' + pageNumber); 
if (pageNumber === 1) { 
setPosts(response.data.posts); // first page: replace the list 
} else { 
setPosts([...posts, ...response.data.posts]); // next pages: add to the list 
} 
setHasMore(response.data.hasMore); 
} catch (err) { 
alert('Could not load posts'); 
} 
setLoading(false); 
} 
// Load the first page when the screen opens. 
useEffect(() => { 
loadPosts(1); 
}, []); 
function loadMore() { 
const nextPage = page + 1; 
setPage(nextPage); 
loadPosts(nextPage); 
} 
// Put a new post at the top of the list. 
function addNewPost(newPost) { 
setPosts([newPost, ...posts]); 
} 
// After a like or comment, swap the old post with the updated one. 
function replacePost(updatedPost) { 
const newList = posts.map((p) => (p._id === updatedPost._id ? updatedPost 
: p)); 
setPosts(newList); 
} 
return ( 
<Box> 
<AppBar position="sticky" color="transparent" elevation={0} sx={{ 
borderBottom: '1px solid #1f2937' }}> 
<Toolbar sx={{ justifyContent: 'space-between' }}> 
<Typography variant="h5" fontWeight={800}>Social</Typography> 
<Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}> 
<Typography variant="body2">Hi, {user.username}</Typography> 
<Button size="small" variant="outlined" onClick=
{logout}>Logout</Button> 
</Box> 
</Toolbar> 
</AppBar> 
<Container maxWidth="sm" sx={{ py: 3 }}> 
<CreatePost addNewPost={addNewPost} /> 
{posts.map((post) => ( 
<PostCard key={post._id} post={post} user={user} replacePost=
{replacePost} /> 
))} 
{loading && <Typography textAlign="center">Loading...</Typography>} 
{!loading && posts.length === 0 && ( 
<Typography textAlign="center" color="text.secondary">No posts yet. 
Be the first!</Typography> 
)} 
{!loading && hasMore && ( 
<Box sx={{ textAlign: 'center' }}> 
<Button variant="outlined" onClick={loadMore}>Load more</Button> 
</Box> 
)} 
</Container> 
</Box> 
); 
}