import express from "express";
import connectDb from "../config/db.js"
import taskRouter from "../router/task.router.js"

const app = express();

app.use(express.json());
await connectDb()
app.use("/api/task", taskRouter)



export default app;