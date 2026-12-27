const mongoose = require('mongoose'); 
// This is the shape of one user in the users collection. 
const userSchema = new mongoose.Schema({ 
username: String, 
email: String, 
password: String, // we save the hashed password, never the real one 
}); 
module.exports = mongoose.model('User', userSchema);