import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { taskContext } from "../context/TaskContext";
import TaskForm from "../components/TaskForm";

const CreateTaskPage = () => {
    const { handleCreate } = useContext(taskContext);
    const navigate = useNavigate();

    return (
        <TaskForm onSubmit={(data) => {
            handleCreate(data);
            navigate("/");
        }} />
    );
};

export default CreateTaskPage;