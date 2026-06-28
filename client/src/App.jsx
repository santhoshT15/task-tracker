import { Route, Routes, useNavigate } from "react-router-dom"
import Home from "./pages/Home"
import TaskContextProvider from "./context/TaskContext"
import CreateTaskPage from "./pages/CreateTask"
import EditTask from "./pages/EditTask"

function App() {

  return (
    <TaskContextProvider>
      <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/create" element={<CreateTaskPage />} />
      <Route path="/edit/:id" element={<EditTask />} />
    </Routes>
    </TaskContextProvider>
  )
}

export default App
