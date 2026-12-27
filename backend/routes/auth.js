const express = require('express'); 
const bcrypt = require('bcryptjs'); 
const jwt = require('jsonwebtoken'); 
const User = require('../models/User'); 
const router = express.Router(); 
// Make a token that holds the username. The frontend sends it back later. 
function makeToken(user) { 
return jwt.sign({ username: user.username }, process.env.JWT_SECRET, { 
expiresIn: '7d', 
}); 
} 
// SIGNUP: create a new account 
router.post('/signup', async (req, res) => { 
try { 
const { username, email, password } = req.body; 
if (!username || !email || !password) { 
return res.status(400).json({ message: 'Please fill all fields' }); 
} 
// stop two accounts with the same email 
const oldUser = await User.findOne({ email: email.toLowerCase() }); 
if (oldUser) { 
return res.status(400).json({ message: 'This email is already used' }); 
} 
// hash the password so it is safe in the database 
const hashedPassword = await bcrypt.hash(password, 10); 
const user = await User.create({ 
username, 
email: email.toLowerCase(), 
password: hashedPassword, 
}); 
res.json({ token: makeToken(user), user: { username: user.username, 
email: user.email } }); 
} catch (error) { 
res.status(500).json({ message: 'Server error' }); 
} 
}); 
// LOGIN: check email and password 
router.post('/login', async (req, res) => { 
try { 
const { email, password } = req.body; 
const user = await User.findOne({ email: (email || '').toLowerCase() }); 
if (!user) { 
return res.status(400).json({ message: 'Wrong email or password' }); 
} 
// compare the typed password with the hashed one 
const isMatch = await bcrypt.compare(password, user.password); 
if (!isMatch) { 
return res.status(400).json({ message: 'Wrong email or password' }); 
} 
res.json({ token: makeToken(user), user: { username: user.username, 
email: user.email } }); 
} catch (error) { 
res.status(500).json({ message: 'Server error' }); 
} 
}); 
module.exports = router;