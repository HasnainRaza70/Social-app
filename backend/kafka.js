const {Kafka} = require ("kafkajs");
require ("dotenv").config();
const fs = require ("fs");
const kafka = new Kafka({
    clientId:"socialapp",
    brokers:[process.env.KAFKA_BROKER] ,
    ssl:{ ca:[fs.readFileSync("./ca.pem", "utf-8")]},
    sasl: {
        mechanism:"scram-sha-256",
        username: process.env.KAFKA_USERNAME,
        password: process.env.KAFKA_PASSWORD,

    },
});
const producer =kafka.producer();
producer.connect().catch((err)=>{
    console.error(err);
}); 
module.exports={kafka,producer};