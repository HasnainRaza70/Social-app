const jwt = require('jsonwebtoken'); 
// This runs before any route that needs a logged in user. 
// It reads the token from the request and finds out who the user is. 
function checkLogin(req, res, next) { 
const header = req.headers.authorization; 
// the token comes as: Bearer <token> 
if (!header) { 
return res.status(401).json({ message: 'Please log in first' }); 
} 
const token = header.split(' ')[1]; 
try { 
const info = jwt.verify(token, process.env.JWT_SECRET); 
req.username = info.username; // save the name for the next function 
2 / 19
next(); 
} catch (error) { 
res.status(401).json({ message: 'Login expired, please log in again' }); 
} 
} 
module.exports = checkLogin;