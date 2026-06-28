import { useContext, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";
import { taskContext } from "../context/TaskContext";


const initialState = {
    title: "",
    description : "",
    status: "Pending",
    priority : "Medium",
    dueDate : ""
}


const TaskForm = ({existingTask = null, onSubmit}) => {
    const [formData, setFormData] = useState(initialState);
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const isEditing = !!existingTask;
    //if editing, prefill the form
    useEffect(() => {
        if(existingTask){
            setFormData({
                    title: existingTask.title || "",
                    description: existingTask.description || "",
                    status: existingTask.status || "Pending",
                    priority: existingTask.priority || "Medium",
                    dueDate: existingTask.dueDate
                    ? new Date(existingTask.dueDate).toISOString().split("T")[0]
                    : "",
            })
        }
    },[existingTask])

    const validate = () => {
        const newErrors = {};
        if(!formData.title.trim()) newErrors.title = "Title is required";
        if(!formData.description.trim()) newErrors.description = "Description is required";
        if(!formData.dueDate) newErrors.dueDate = " Due Date is required";
        return newErrors;
    }

    const handleChange = (e) => {
        const {name, value} = e.target
        setFormData((prev) => ({...prev, [name]: value}))
        //clear error on change
        if(errors[name]){
            setErrors((prev) => ({...prev, [name] : ""}))
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validate();
        if(Object.keys(validationErrors).length > 0){
            setErrors(validationErrors);
            return;
        }
        onSubmit(formData);
    }


  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center px-4 py-10">
        <div className="bg-white rounded-2xl shodow-md border border-gray-100 w-full max-w-lg p-8">
            {/* Form Header */}
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800">
                    {isEditing ? "Edit Task" : "Create Task"}
                </h2>
                <p className="text-sm text-gray-400 mt-1">
                    {isEditing ? "Update the details below" : "Fill in the details to add a new task"}
                </p>
            </div>
            {/* Form Content */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Title */}
                 <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Title <span className="text-red-500">*</span>
                    </label>
                    <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Enter task title"
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition
                        ${errors.title ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-blue-400 bg-white"}`}
                    />
                    {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title}</p>}
                </div>
                 {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter task description"
              rows={4}
              className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition resize-none
                ${errors.description ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-blue-400 bg-white"}`}
            />
            {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
          </div>
 
          {/* Status + Priority */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-blue-400 bg-white"
              >
                <option value="Pending">Pending</option>
                <option value="InProgress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
 
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Priority</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-blue-400 bg-white"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
          </div>
 
          {/* Due Date */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Due Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition
                ${errors.dueDate ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-blue-400 bg-white"}`}
            />
            {errors.dueDate && <p className="text-xs text-red-500 mt-1">{errors.dueDate}</p>}
          </div>
 
          {/* Buttons */}
          <div className="flex gap-3 mt-2">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition"
            >
              {isEditing ? "Update Task" : "Create Task"}
            </button>
          </div>
 
            </form>
        </div>
    </div>
  )
}

export default TaskForm