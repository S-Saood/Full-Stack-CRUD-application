import { Plus, Send } from "lucide-react";

export default function CreateTaskForm({title, setTitle, description, setDescription, handleSubmit, status, setStatus}) {





  return (
    <section className="mb-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">

      <h2 className="mb-5 flex items-center gap-2 text-xl font-bold text-green-700">
        <Plus size={26} />
        Create New Task
      </h2>

      <form onSubmit={handleSubmit}
      className="grid grid-cols-1 gap-4 lg:grid-cols-[1.2fr_1.4fr_0.65fr_auto]">

        <div>
          <label className="mb-2 block text-sm font-semibold">
            Title
          </label>
          <input
            onChange={(e)=> setTitle(e.target.value)}
            value={title}
            placeholder="Enter task title..."
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:border-green-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold">
            Description
          </label>
          <textarea
          onChange={(e)=> setDescription(e.target.value)}
            value={description}
            placeholder="Enter task description..."
            rows={1}
            className="w-full resize-y rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:border-green-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold">
            Status
          </label>
          <select
          onChange={(e)=> setStatus( e.target.value)}
            value={status}
          className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
            <option>pending</option>
            <option>completed</option>
          </select>
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700"
          >
            <Send size={18} />
            Add Task
          </button>
        </div>

      </form>
    </section>
  );
}