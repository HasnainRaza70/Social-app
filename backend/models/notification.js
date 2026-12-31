const mongoose =require ("mongoose");
const notificationschema= new mongoose.Schema({
    recipient:"String",
    from:"String",
    postId:"String"
},{timestamps:true});
module.exports=mongoose.model("notification",notificationschema);