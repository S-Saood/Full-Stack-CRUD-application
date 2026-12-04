import mongoose from "mongoose"



// schema
const taskSchema = new mongoose.Schema({
  title: {
    type: String, 
    required:true,
    trim: true
  },
  description: {
    type: String, 
    required: true,
    trim: true
  }, 
  status: {
    type: String, 
    enum: ["pending", "completed"],
    default : "pending"
  }
}, {timestamps: true})



//model db
const Taskmodel = mongoose.model("Task", taskSchema)

export default Taskmodel
