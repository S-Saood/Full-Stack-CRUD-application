import {React, useState, useEffect} from "react"
import CreateTaskForm from "./CreateTaskForm";
import SearchAndFilter from "./SearchAndFilter";
import TaskList from "./TaskList";
import axios from "axios"
export default function TaskManager() 
  
{
  const[title, setTitle] = useState("")
  const[description, setDescription] = useState("")
  const[status, setStatus] = useState("pending")
  
  //edit taks state
  const[editTaskId, setEditTaskId]= useState(null)

  //to store all tasks
  const[tasks, setTask]=useState([])
  const[search, setSearch] = useState("")


  

  

//create task 
async function handleSubmit(e) {
  e.preventDefault();

  const newTask = {
    title,
    description,
    status
  };

  try {
    if (editTaskId) {
      // Update existing task
      const response = await axios.put(
        `/api/task/update/${editTaskId}`,
        newTask
      );

      console.log(response.data);

    } else {
      // Create new task
      const response = await axios.post(
        "/api/task/create",
        newTask
      );

      console.log(response.data);
    }

    // Reset form
    setTitle("");
    setDescription("");
    setStatus("pending");
    setEditTaskId(null);

    // Refresh tasks
    getAllTasks();

  } catch (error) {
    console.log(error.response?.data || error.message);
  }
}



//get all task
  async function getAllTasks() {
    
    try {
      const response = await axios.get("/api/task/readTasks")

      setTask(response.data.data)

    } catch (error) {
      console.log(error.response?.data)
    }
  }


  useEffect(()=>{
    getAllTasks()
  }, [])




  //delete task
  async function deleteTask(task) {
    console.log(task)

    try {
      const deletedTask = await axios.delete(`/api/task/delete/${task._id}`)

      console.log(deletedTask)
      getAllTasks()

    } catch (error) {
      console.log(error.response?.data)
    }
  }



  //update status 
  async function handleUpdateStatus(taskId, status) {
      try {
        const response = await axios.patch(`/api/task/update-status/${taskId}`, {status})

        console.log(response.data)

        await getAllTasks()
      } catch (error) {
            console.log(error.response?.data || error.message);

      }
  }
  


  // update task
  async function updateTask(task) {
    
    setTitle(task.title)
    setDescription(task.description)
    setStatus(task.status)

    //means add edit id in state
  setEditTaskId(task._id);

  }


  return (
    <div className="min-h-screen bg-[#111315] p-3 sm:p-5 lg:p-8">

      <div className="mx-auto flex min-h-[calc(100vh-40px)] max-w-[1600px] overflow-hidden rounded-2xl bg-[#f5f5fa] shadow-2xl">

        {/* Sidebar */}
        <aside className="hidden w-[250px] shrink-0 flex-col bg-[#151719] text-white md:flex">

          <div className="px-7 py-8">
            <h1 className="text-2xl font-bold">
              Task
              <span className="block text-lime-400">
                Manager
              </span>
            </h1>
          </div>

          <nav className="space-y-2 px-4">
            <button className="w-full rounded-xl border-l-4 border-lime-400 bg-[#29491b] px-5 py-4 text-left">
              All Tasks
            </button>

            <button className="w-full rounded-xl px-5 py-4 text-left text-gray-300 hover:bg-white/5">
              Pending
            </button>

            <button className="w-full rounded-xl px-5 py-4 text-left text-gray-300 hover:bg-white/5">
              Completed
            </button>
          </nav>

          <div className="mt-auto border-t border-white/10 p-6">
            <h3 className="font-semibold">Stay Productive!</h3>
            <p className="mt-1 text-sm text-gray-400">
              Get more done today.
            </p>
          </div>
        </aside>

        {/* Main content */}
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">

          <header className="mb-8">
            <h1 className="text-4xl font-extrabold text-[#17191c] sm:text-5xl">
              Task <span className="text-green-600">Manager</span>
            </h1>

            <p className="mt-2 text-lg text-gray-500">
              Organize. Prioritize. Get it Done.
            </p>
          </header>

          <CreateTaskForm 
          title={title}
          setTitle={setTitle}
          description={description}
          setDescription={setDescription}
          status={status}
          setStatus={setStatus}
          handleSubmit={handleSubmit}/>

          <SearchAndFilter 
          tasks={tasks}
          setSearch={setSearch}
          search={search}/>

          <TaskList 
          tasks={tasks}
          deleteTask={deleteTask}
          handleUpdateStatus={handleUpdateStatus}
          updateTask={updateTask}
          search={search}/>

        </main>
      </div>
    </div>
  );
}