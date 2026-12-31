require('./consumer.js')
require('dotenv').config(); // loads the .env file 
const express = require('express'); 
const mongoose = require('mongoose'); 
const cors = require('cors'); 
const app = express(); 
app.use(cors()); // lets the frontend call this backend 
app.use(express.json({ limit: '5mb' })); // read JSON, big enough for images 
app.get('/', (req, res) => res.send('API is running')); 
app.use('/api/auth', require('./routes/auth')); 
app.use('/api/posts', require('./routes/posts')); 
// connect to MongoDB first, then start the server 
mongoose 
.connect(process.env.MONGO_URI) 
.then(() => { 
console.log('MongoDB connected'); 
app.listen(process.env.PORT || 5000, () => console.log('Server is running')); 
}) 
.catch((error) => console.log('Database error:', error.message));