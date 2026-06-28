import express from "express";
import {createTask, getTasks, updateTask, deleteTask} from "../controllers/TaskContoller.js"

const taskRouter = express.Router();

//Routers
taskRouter.post("/create", createTask);
taskRouter.get("/get", getTasks);
taskRouter.put("/update/:id", updateTask);
taskRouter.delete("/delete/:id", deleteTask)

export default taskRouter