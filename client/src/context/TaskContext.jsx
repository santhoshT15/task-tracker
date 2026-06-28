import { createContext, useEffect, useState } from "react";
import {createTask, deleteTask, fetchALLTask, updateTask} from '../services/TaskService.js'

export const taskContext = createContext();

const TaskContextProvider = (props) =>{
    const [task, setTask] = useState([]);
    const [loading, setLoading] = useState(false)


    const fetchTasks = async () => {
        setLoading(true);
        const data = await fetchALLTask();
        setTask(data.tasks);
        setLoading(false);

    }
   const handleCreate = async (formData) => {
        await createTask(formData);
        await fetchTasks();
    }

    const handleDelete = async (id) => {
        await deleteTask(id);
        await fetchTasks();
    }

    const handleUpdate = async (id, formData) => {
        await updateTask(id, formData);
        await fetchTasks();
    }

    useEffect(() => {
        fetchTasks();
    }, [])

    const contextValue = { task, loading, handleCreate, handleDelete, handleUpdate };

  return (
    <taskContext.Provider value={contextValue}>
      {props.children}
    </taskContext.Provider>
  );
}

export default TaskContextProvider;