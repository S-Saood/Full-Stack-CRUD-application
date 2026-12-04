import { Search, List } from "lucide-react";

export default function SearchAndFilter({tasks, setSearch}) {
  
  return (
    <section className="mb-5 flex flex-wrap items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">

      {/* Search */}
      <div className="relative min-w-[220px] flex-1">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          size={20}
        />

        <input onChange={(e)=> setSearch(e.target.value)}
          placeholder="Search tasks by title..."
          className="w-full rounded-xl border border-gray-200 py-3 pl-12 pr-4 outline-none focus:border-green-500"
        />
      </div>

      {/* Filter */}
      {/* <select className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm">
        <option>All Status</option>
        <option>Pending</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select> */}

      {/* Sort */}
      {/* <select className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm">
        <option>Newest First</option>
        <option>Oldest First</option>
        <option>Alphabetical</option>
      </select> */}

      {/* Total */}
      <div className="rounded-xl bg-green-50 px-4 py-3 text-sm font-bold text-green-700">
        <List className="mr-2 inline" size={18} />
        Total: {tasks.length}
      </div>

    </section>
  );
}