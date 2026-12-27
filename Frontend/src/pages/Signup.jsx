import { useState } from 'react'; 
import { Link } from 'react-router-dom'; 
import { Box, Paper, TextField, Button, Typography, Alert } from 
'@mui/material'; 
import api from '../api'; 
export default function Signup({ saveLogin }) { 
const [username, setUsername] = useState(''); 
const [email, setEmail] = useState(''); 
const [password, setPassword] = useState(''); 
const [error, setError] = useState(''); 
async function handleSubmit(e) { 
e.preventDefault(); 
setError(''); 
try { 
const response = await api.post('/auth/signup', { username, email, 
password }); 
saveLogin(response.data); 
} catch (err) { 
setError(err.response?.data?.message || 'Something went wrong'); 
} 
} 
return ( 
<Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', 
justifyContent: 'center', p: 2 }}> 
<Paper component="form" onSubmit={handleSubmit} sx={{ p: 4, width: 
'100%', maxWidth: 400 }}> 
<Typography variant="h5" fontWeight={700} mb={2}>Create 
account</Typography> 
{error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>} 
<TextField fullWidth label="Username" margin="normal" value=
{username} onChange={(e) => setUsername(e.target.value)} required /> 
<TextField fullWidth label="Email" type="email" margin="normal" 
value={email} onChange={(e) => setEmail(e.target.value)} required /> 
<TextField fullWidth label="Password" type="password" margin="normal" 
value={password} onChange={(e) => setPassword(e.target.value)} required /> 
<Button fullWidth type="submit" variant="contained" size="large" sx=
{{ mt: 2 }}>Sign up</Button> 
<Typography variant="body2" mt={2} textAlign="center"> 
Already have an account? <Link to="/login">Login</Link> 
</Typography> 
</Paper> 
</Box> 
); 
}