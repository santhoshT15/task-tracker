import Task from "../models/Task.js";

const createTask = async(req, res) => {
    const {title, description, status, priority, dueDate} = req.body;

    try {
        const taskExists = await Task.findOne({title});
        if(taskExists){
            return res.status(409).json({success: false, message: "Title is already availabe"})
        }
        const task = new Task({
            title,
            description,
            status,
            priority,
            dueDate
        })
        await task.save();
        res.status(201).json({
            success: true,
            message: "Task registered successfully !!!",
            task
        })

    } catch (error) {
        console.log(error.message)
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find();
        res.status(200).json({
            success:true,
            message: "Tasks fetched successfully!!!",
            tasks
        })
    } catch (error) {
        console.log(error.message);
        res.status(500).json({
            success:false,
            message: error.message
        })
    }
}

const updateTask = async (req, res) => {
    const {title, description, status, priority, dueDate} = req.body;
    const {id} = req.params
    try {
        const task = await Task.findById(id)
        if(!task){
            return res.status(404).json({
                success: false,
                message: "Task not found"
            })
        }
        const updatedTask = await Task.findByIdAndUpdate(id,{
         title, description, status, priority, dueDate
        },{new: true})
        res.status(200).json({
            success: true,
            message: "Task updated successfully!!!",
            updatedTask
        }) 
    } catch (error) {
        console.log(error.message);
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const deleteTask = async(req, res) => {
    const { id } = req.params;
    try {
         const deletedTask = await Task.findByIdAndDelete(id);
         if (!deletedTask) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }
        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        })
    } catch (error) {
        console.log(error.message)
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export {createTask, getTasks, updateTask, deleteTask}