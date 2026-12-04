import express from "express"
import {createTask, getAllTasks, getSingleTask, deleteTask, updateTask, updateStatus} from "../controller/task.controller.js"

const router = express.Router()



//create router 
router.post("/create", createTask)


//get all task router
router.get("/readTasks", getAllTasks)


//get single task
router.get("/readSingle/:taskId", getSingleTask)



//update 1 thing from task status
router.patch("/update-status/:taskId", updateStatus)



//delete task
router.delete("/delete/:taskId", deleteTask)



//update task 
router.put("/update/:taskId", updateTask)






export default router