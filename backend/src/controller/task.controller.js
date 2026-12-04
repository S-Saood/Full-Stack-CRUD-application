import Taskmodel from "../model/task.model.js"


//create task controller
const createTask = async (req, res)=>{
  const {title, description, status} = req.body

  const task = await Taskmodel.create({
    title, description, status
  })

  return res.status(201).json({
    message: "Task created successfully",
    data:{
      task
    }
  })
}



//get all tasks controller
const getAllTasks = async (req, res)=>{
  
  const tasks = await Taskmodel.find()

  return res.status(200).json({
    message: "Tasks fetched successfully",
    data : tasks 
  })
}



//get single task controller
const getSingleTask = async (req, res)=>{
  const {taskId} = req.params

  if(!taskId){
    return res.status(400).json({
      message: "Task ID is required"
    })
  }

  const task = await Taskmodel.findById(taskId)

  return res.status(200).json({
    message: "Single task fetched successfully", 
    data: {
      task
    }
  })
}




//get single task controller
const deleteTask = async (req, res)=>{
  const {taskId} = req.params

  if(!taskId){
    return res.status(400).json({
      message: "Task ID is required"
    })
  }

  const deleteTask = await Taskmodel.findByIdAndDelete(taskId)

  return res.status(200).json({
    message: "Task deleted successfully",
    data: {deleteTask}
  })
}




//update task controller
const updateTask = async (req, res)=>{
  const {taskId} = req.params
  const {title, description} = req.body

  if(!taskId){
    return res.status(400).json({
      message: "Task ID is required"
    })
  }


  const updatedTask = await Taskmodel.findByIdAndUpdate(taskId, {
    title, 
    description, 
  })


  return res.status(200).json({
    message: "Task updated successfully",
    data: {
      task : updatedTask
    }
  })

}




const updateStatus = async (req, res)=>{
  const {taskId} = req.params
  const {status} = req.body

   if(!taskId){
    return res.status(400).json({
      message: "Task ID is required"
    })
  }

  const updatedTask  = await Taskmodel.findByIdAndUpdate(taskId, 
    {status}, 
  )

  return res.status(200).json({
    message: "Status changed successfully",
    data: updatedTask
  })
}




export {createTask, getAllTasks, getSingleTask, deleteTask, updateTask, updateStatus}