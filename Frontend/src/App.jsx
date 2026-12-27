import { useState } from 'react'; 
import { Routes, Route, Navigate } from 'react-router-dom'; 
import { ThemeProvider } from '@mui/material'; 
import theme from './theme'; 
import Login from './pages/Login'; 
import Signup from './pages/Signup'; 
import Feed from './pages/Feed'; 
export default function App() { 
// On page load, check if the user was already logged in before. 
const savedUser = localStorage.getItem('user'); 
const [user, setUser] = useState(savedUser ? JSON.parse(savedUser) : null); 
// Called after a successful login or signup. 
function saveLogin(data) { 
localStorage.setItem('token', data.token); 
localStorage.setItem('user', JSON.stringify(data.user)); 
setUser(data.user); 
} 
// Clear everything on logout. 
function logout() { 
localStorage.removeItem('token'); 
localStorage.removeItem('user'); 
setUser(null); 
} 
return ( 
<ThemeProvider theme={theme}> 
<Routes> 
<Route path="/login" element={user ? <Navigate to="/" /> : <Login 
saveLogin={saveLogin} />} /> 
<Route path="/signup" element={user ? <Navigate to="/" /> : <Signup 
saveLogin={saveLogin} />} /> 
<Route path="/" element={user ? <Feed user={user} logout={logout} /> 
: <Navigate to="/login" />} /> 
</Routes> 
</ThemeProvider> 
); 
}
