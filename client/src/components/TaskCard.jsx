import React from 'react'
import { Calendar, Trash2, Pencil } from "lucide-react";

const priorityConfig = {
    High: "bg-red-100 text-red-600",
    Medium: "bg-yellow-100 text-yellow-600",
    Low: "bg-green-100 text-green-600"
}

const statusConfig= {
    Pending: "bg-gray-100 text-gray-600",
    InProgress: "bg-blue-100 text-blue-600",
    Completed: "bg-emerald-100 text-emerald-600"
}

const TaskCard = ({task, onEdit, onDelete}) => {
    const { title, description, status, priority, dueDate } = task;

    const formattedDate = dueDate ? new Date(dueDate).toLocaleDateString(
        "en-IN",{
            day:"numeric",
            month:"short",
            year: "numeric"
        }
    ):"No Due Date";

    const isOverdue = dueDate && new Date(dueDate) < new Date() && status !== "Compeleted";

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex flex-col gap-3 hover:shadow-md transition-shadow">
      
      {/* Top Row - Priority + Status */}
      <div className="flex items-center justify-between">
        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${priorityConfig[priority] || "bg-gray-100 text-gray-600"}`}>
          {priority}
        </span>
        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusConfig[status] || "bg-gray-100 text-gray-600"}`}>
          {status}
        </span>
      </div>
 
      {/* Title */}
      <h3 className="text-base font-bold text-gray-800 leading-snug">{title}</h3>
 
      {/* Description */}
      <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">{description}</p>
 
      {/* Due Date */}
      <div className={`flex items-center gap-1.5 text-xs font-medium ${isOverdue ? "text-red-500" : "text-gray-400"}`}>
        <Calendar size={13} />
        <span>{isOverdue ? "Overdue · " : ""}{formattedDate}</span>
      </div>
      {/* Created & Updated */}
        <div className="flex flex-col gap-1 text-xs text-gray-400">
        <span>
            Created: {new Date(task.createdAt).toLocaleDateString("en-IN", {
            day: "numeric", month: "short", year: "numeric"
            })}
        </span>
        {task.updatedAt !== task.createdAt && (
            <span>
            Updated: {new Date(task.updatedAt).toLocaleDateString("en-IN", {
                day: "numeric", month: "short", year: "numeric"
            })}
            </span>
        )}
        </div>
 
      {/* Divider */}
      <div className="border-t border-gray-100" />
 
      {/* Actions */}
      <div className="flex items-center justify-end gap-2">
        <button
          onClick={() => onEdit(task)}
          className="flex items-center gap-1.5 text-xs font-medium text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition"
        >
          <Pencil size={13} />
          Edit
        </button>
        <button
          onClick={() => onDelete(task._id)}
          className="flex items-center gap-1.5 text-xs font-medium text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg transition"
        >
          <Trash2 size={13} />
          Delete
        </button>
      </div>
 
    </div>
  )
}

export default TaskCard