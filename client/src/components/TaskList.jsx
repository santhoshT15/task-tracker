import React, { useContext } from 'react'
import {taskContext} from '../context/TaskContext.jsx'
import TaskCard from './TaskCard'
import { useNavigate } from 'react-router-dom'


const TaskList = () => {
    const {task, handleDelete} = useContext(taskContext)
    const navigate = useNavigate()

    if(!task || task.length === 0){
        return (
            <div className='text-center text-gray-400 mt-20'>
                <p className='text-lg font-medium'>No tasks yet</p>
                <p className='text-sm'>Create your first task to get started</p>
            </div>
        );
    }

  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-6'>
        {task.map((t, index) => (
            <TaskCard 
            key={t._id || index}
            task={t}
            onEdit={(task) => navigate(`/edit/${task._id}`)}
            onDelete={(id) => handleDelete(id)}

            />
        ))}
    </div>
  )
}

export default TaskList