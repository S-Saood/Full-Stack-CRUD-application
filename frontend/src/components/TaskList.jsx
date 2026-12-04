
import {
  List,
  Clock3,
  CircleCheck,
  CalendarDays,
  Check,
  Pencil,
  Trash2,
} from "lucide-react";

const statusStyles = {
  pending: "bg-blue-50 text-blue-600",
  completed: "bg-green-50 text-green-700",
};

const statusLabels = {
  pending: "Pending",
  completed: "Completed",
};

export default function TaskList({
  tasks,
  deleteTask,
  handleUpdateStatus,
  updateTask, 
  search
}) {
  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "pending"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "completed"
  ).length;


const filteredTask = tasks.filter((task)=> task.title.toLowerCase().includes(search.toLowerCase()))


  return (
    <>
      {/* Tabs */}
      <div className="mb-5 flex flex-wrap gap-3">

        <button className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 font-semibold text-white">
          <List size={18} />
          All Tasks ({totalTasks})
        </button>

        <button className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 font-semibold text-gray-700">
          <Clock3 size={18} />
          Pending ({pendingTasks})
        </button>

        <button className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 font-semibold text-gray-700">
          <CircleCheck size={18} />
          Completed ({completedTasks})
        </button>

      </div>

      {/* Tasks */}
      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

        {tasks.length === 0 ? (
          <div className="py-12 text-center text-gray-500">
            <p className="font-medium">No tasks found</p>
            <p className="mt-1 text-sm">
              Create a new task to get started.
            </p>
          </div>
        ) : (
          filteredTask.map((task) => (
            <article
              key={task._id}
              className={`flex flex-col gap-4 border-b border-gray-100 p-5 last:border-b-0 sm:flex-row sm:items-center ${
                task.status === "completed"
                  ? "bg-green-50/40"
                  : "hover:bg-gray-50"
              }`}
            >

              {/* Checkbox */}
              <div
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 ${
                  task.status === "completed"
                    ? "border-green-600 bg-green-600 text-white"
                    : "border-gray-300"
                }`}
              >
                {task.status === "completed" && (
                  <Check size={16} strokeWidth={3} />
                )}
              </div>

              {/* Details */}
              <div className="min-w-0 flex-1">
                <h3
                  className={`font-bold text-gray-900 ${
                    task.status === "completed"
                      ? "line-through opacity-60"
                      : ""
                  }`}
                >
                  {task.title}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {task.description}
                </p>
              </div>

              {/* Status */}
              <span
                className={`w-fit rounded-full px-3 py-1.5 text-xs font-semibold ${
                  statusStyles[task.status]
                }`}
              >
                {statusLabels[task.status]}
              </span>

              {/* Date */}
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <CalendarDays size={17} />

                {new Date(task.createdAt).toLocaleDateString(
                  "en-IN",
                  {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  }
                )}
              </div>

              {/* Buttons */}
              <div className="flex items-center gap-2">

                {/* Mark Done */}
                {task.status === "pending" && (
                  <button
                    onClick={() =>
                      handleUpdateStatus(
                        task._id,
                        "completed"
                      )
                    }
                    className="flex items-center gap-2 rounded-xl border border-green-300 px-3 py-2 text-sm text-green-700 hover:bg-green-50"
                  >
                    <Check size={17} />
                    <span className="hidden xl:block">
                      Mark Done
                    </span>
                  </button>
                )}

                {/* Edit */}
                <button onClick={()=> updateTask(task)}
                  className="flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-800 hover:bg-gray-100"
                >
                  <Pencil size={17} />
                  <span className="hidden xl:block">
                    Edit
                  </span>
                </button>

                {/* Delete */}
                <button
                  onClick={() => deleteTask(task)}
                  className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600 hover:bg-red-100"
                >
                  <Trash2 size={17} />
                  <span className="hidden xl:block">
                    Delete
                  </span>
                </button>

              </div>
            </article>
          ))
        )}

      </section>

      {/* Footer */}
      <p className="mt-5 text-center text-sm text-gray-400">
        Showing {totalTasks} of {totalTasks} tasks
      </p>
    </>
  );
}