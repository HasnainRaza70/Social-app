# Social App

A full-stack mini social app where users can sign up, log in, create text or image posts, like and comment. Likes also trigger notifications through Kafka.

## Live demo

- Frontend: https://social-app-five-weld.vercel.app
- Backend API: https://social-app-g522.onrender.com

## Tech stack

- Frontend: React (Vite), Material UI
- Backend: Node.js, Express
- Database: MongoDB Atlas (users, posts, notifications)
- Auth: JWT, passwords hashed with bcrypt
- Messaging: Apache Kafka (Aiven) with kafkajs
- Hosting: Vercel (frontend), Render (backend)

## Features

- Signup and login with JWT authentication
- Create posts with text or an image
- Public paginated feed, 5 posts per page
- Like and unlike posts
- Comment on posts
- Event-driven notifications using Kafka

## How Kafka is used

When a user likes a post, the like route saves the like and then sends an event to the post-liked topic using a Kafka producer. It does not wait for the notification work.

A separate consumer script (backend/consumer.js) listens to the topic as part of a consumer group, and saves a notification in MongoDB.

This keeps the like request fast. If the consumer is down, messages wait in Kafka and are processed when it comes back.

## Run locally

1. Clone the repo and open the backend folder.
2. Run npm install.
3. Create a .env file with your MongoDB URI, JWT secret and Kafka broker, port, username and password. Never commit this file.
4. Start the server with node server.js, and the consumer in a second terminal with node consumer.js.
5. In the frontend folder, run npm install and npm run dev, with VITE_API_URL pointing to your backend.

## Project structure

- backend: server, routes, models, middleware, Kafka producer and consumer
- frontend: React app

## Author

Hasnain Raza, github.com/HasnainRaza70