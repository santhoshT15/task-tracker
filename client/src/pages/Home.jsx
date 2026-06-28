import React from 'react'
import NavBar from '../components/NavBar'
import TaskList from '../components/TaskList'
import { Plus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const navigate = useNavigate();
  return (
    <>
    <NavBar/>
    <div className="px-6 py-6">
        
        {/* Header Row */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">My Tasks</h2>
            <p className="text-sm text-gray-400">Manage and track your work</p>
          </div>
          <button
            onClick={() => navigate("/create")}
            className="flex items-center gap-2 bg-blue-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-blue-700 transition"
          >
            <Plus size={16} />
            New Task
          </button>
        </div>

        <TaskList />
      </div>
    </>
  )
}

export default Home