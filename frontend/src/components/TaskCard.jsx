
// import {
//   Check,
//   Pencil,
//   Trash2,
//   CalendarDays,
// } from "lucide-react";

// const statusStyles = {
//   pending: "bg-blue-50 text-blue-600",
//   "in-progress": "bg-orange-50 text-orange-600",
//   completed: "bg-green-50 text-green-700",
// };

// const statusLabels = {
//   pending: "Pending",
//   "in-progress": "In Progress",
//   completed: "Completed",
// };

// export default function TaskCard({deleteTask, task}) {
//   const isCompleted = task.status === "completed";

//   return (
//     <article
//       className={`flex flex-col gap-4 border-b border-gray-100 p-5 transition last:border-b-0 sm:flex-row sm:items-center ${
//         isCompleted
//           ? "bg-green-50/50"
//           : "hover:bg-gray-50"
//       }`}
//     >
//       {/* Checkbox */}
//       <button
//         onClick={() => onComplete(task._id)}
//         className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 ${
//           isCompleted
//             ? "border-green-600 bg-green-600 text-white"
//             : "border-gray-300 text-transparent hover:border-green-500"
//         }`}
//       >
//         <Check size={16} strokeWidth={3} />
//       </button>

//       {/* Task details */}
//       <div className="min-w-0 flex-1">
//         <h3
//           className={`font-bold text-gray-900 ${
//             isCompleted ? "line-through opacity-60" : ""
//           }`}
//         >
//           {task.title}
//         </h3>

//         <p
//           className={`mt-1 text-sm text-gray-500 ${
//             isCompleted ? "line-through opacity-60" : ""
//           }`}
//         >
//           {task.description}
//         </p>
//       </div>

//       {/* Status */}
//       <span
//         className={`w-fit rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[task.status]}`}
//       >
//         {statusLabels[task.status]}
//       </span>

//       {/* Date */}
//       <div className="flex items-center gap-2 text-sm text-gray-500">
//         <CalendarDays size={17} />
//         {formatDate(task.createdAt)}
//       </div>

//       {/* Actions */}
//       <div className="flex items-center gap-2">

//         <button
//           onClick={() => onComplete(task._id)}
//           disabled={isCompleted}
//           className="flex items-center gap-2 rounded-xl border border-green-300 px-3 py-2 text-sm font-medium text-green-700 hover:bg-green-50 disabled:cursor-not-allowed disabled:opacity-40"
//         >
//           <Check size={17} />
//           <span className="hidden xl:inline">Mark Done</span>
//         </button>

//         <button
//           onClick={() => onEdit(task)}
//           className="flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm font-medium text-gray-800 hover:bg-gray-100"
//         >
//           <Pencil size={17} />
//           <span className="hidden xl:inline">Edit</span>
//         </button>

//         <button
//           onClick={() => onDelete(task._id)}
//           className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-100"
//         >
//           <Trash2 size={17} />
//           <span className="hidden xl:inline">Delete</span>
//         </button>

//       </div>
//     </article>
//   );
// }
