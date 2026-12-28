import { useState } from 'react'; 
import { Paper, TextField, Button, Box, IconButton, Alert } from 
'@mui/material'; 
import PhotoCamera from '@mui/icons-material/PhotoCamera'; 
import api from '../api'; 
export default function CreatePost({ addNewPost }) { 
const [text, setText] = useState(''); 
const [image, setImage] = useState(''); 
const [error, setError] = useState(''); 
const [posting,setPosting]= useState(false);
// When the user picks a photo, turn it into text (base64) so we can save it. 
function handleImage(e) { 
const file = e.target.files[0]; 
if (!file) return; 
12 / 19
if (file.size > 2 * 1024 * 1024) { 
setError('Image must be under 2MB'); 
return; 
} 
const reader = new FileReader(); 
reader.onloadend = () => setImage(reader.result); 
reader.readAsDataURL(file); 
} 
async function handlePost() { 
setError(''); 
// one of them is enough 
if (!text.trim() && !image) { 
setError('Write something or add an image'); 
return; 
} 
setPosting(true);
try { 
const response = await api.post('/posts', { text, image }); 
addNewPost(response.data); // show it at the top of the feed 
setText(''); 
setImage(''); 
} catch (err) { 
setError(err.response?.data?.message || 'Could not post'); 
} finally {
  setPosting(false);
}
} 
return ( 
<Paper sx={{ p: 2, mb: 3, border: '1px solid #1f2937' }}> 
{error && <Alert severity="error" sx={{ mb: 1 }}>{error}</Alert>} 
<TextField fullWidth multiline minRows={2} variant="standard" 
placeholder="What's on your mind?" value={text} onChange={(e) => 
setText(e.target.value)} /> 
{image && ( 
<Box sx={{ mt: 2 }}> 
<img src={image} alt="preview" style={{ width: '100%', maxHeight: 
250, objectFit: 'cover', borderRadius: 12 }} /> 
<Button size="small" color="error" onClick={() => 
setImage('')}>Remove image</Button> 
</Box> 
)} 
<Box sx={{ display: 'flex', justifyContent: 'space-between', 
alignItems: 'center', mt: 2 }}> 
<IconButton color="primary" component="label"> 
<PhotoCamera /> 
<input hidden accept="image/*" type="file" onChange={handleImage} 
/> 
</IconButton> 
  <Button
  variant="outlined"
  onClick={handlePost}
  disabled={posting}
  sx={{ borderRadius: 8 }}
>
  {posting ? 'Posting...' : 'Post'}
</Button>
</Box> 
</Paper> 
); 
}
