import { useState } from 'react'; 
import { Link } from 'react-router-dom'; 
import { Box, Paper, TextField, Button, Typography, Alert } from 
'@mui/material'; 
import api from '../api'; 
export default function Login({ saveLogin }) { 
const [email, setEmail] = useState(''); 
const [password, setPassword] = useState(''); 
const [error, setError] = useState(''); 
async function handleSubmit(e) { 
e.preventDefault(); // stop the page from reloading 
setError(''); 
try { 
const response = await api.post('/auth/login', { email, password }); 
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
<Typography variant="h5" fontWeight={700} mb={2}>Welcome 
back</Typography> 
{error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>} 
<TextField fullWidth label="Email" type="email" margin="normal" 
value={email} onChange={(e) => setEmail(e.target.value)} required /> 
<TextField fullWidth label="Password" type="password" margin="normal" 
value={password} onChange={(e) => setPassword(e.target.value)} required /> 
<Button fullWidth type="submit" variant="contained" size="large" sx=
{{ mt: 2 }}>Login</Button> 
<Typography variant="body2" mt={2} textAlign="center"> 
New here? <Link to="/signup">Create an account</Link> 
</Typography> 
</Paper> 
</Box> 
); 
}