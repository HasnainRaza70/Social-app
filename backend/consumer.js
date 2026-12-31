const {kafka} = require ("./kafka");
const Post =require("./models/Post");
const notification = require("./models/notification");
const consumer =kafka.consumer({
    groupId :"like-notifier"
})
const mongoose = require('mongoose');  
mongoose.connect(process.env.MONGO_URI)
const run =async()=>{
await consumer.connect();
await consumer.subscribe({
    topic:"post-liked",
    fromBeginning:true
    
})
await consumer.run({
    eachMessage:async({message})=>{
        console.log(message.value.toString());
        const data=JSON.parse(message.value.toString())
        const post =await Post.findById(data.postId);
        await notification.create({
            recipient:post.username,
            from:data.username,
            postId:data.postId
        });
    }
})
};
run();