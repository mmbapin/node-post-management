import express from "express";

const app = express(); //create an express app

app.use(express.json());

import userRouter from "./routes/user.route.js";
// import postRouter from "./routes/post.route";

app.use("/api/v1/users", userRouter)
// app.use("/api/v1/posts", postRouter)

export default app;