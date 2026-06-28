import { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { taskContext } from "../context/TaskContext";
import TaskForm from "../components/TaskForm";

const EditTask = () => {
    const { id } = useParams();
    const { task, handleUpdate } = useContext(taskContext);
    const navigate = useNavigate();

    // Find the task by id from context
    const existingTask = task.find((t) => t._id === id);

    return (
        <TaskForm
            existingTask={existingTask}
            onSubmit={(data) => {
                handleUpdate(id, data);
                navigate("/");
            }}
        />
    );
};

export default EditTask;