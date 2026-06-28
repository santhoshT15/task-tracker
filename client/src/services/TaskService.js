import axios from 'axios';

const API = import.meta.env.VITE_API_URL;

const fetchALLTask = async () => {
    const res = await axios .get(`${API}/get`);
    return res.data;
}

const createTask = async (taskData) => {
    const res = await axios.post(`${API}/create`, taskData);
    return res.data;
}

const updateTask = async(id, taskData) => {
    const res = await axios.put(`${API}/update/${id}`, taskData);
    return res.data
}

const deleteTask = async(id) => {
    const res = await axios.delete(`${API}/delete/${id}`);
    return res.data
}

export {fetchALLTask, createTask, updateTask, deleteTask};