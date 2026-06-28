import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDb from "./db/db.js";
import taskRouter from "./routers/TaskRoutes.js";

dotenv.config();

//app config
const app = express();
const port = process.env.PORT || 5500;

//db connection
connectDb();

//middlewares
app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"]
}));
app.use(express.json());


app.get("/", (req, res) => {
  res.send("server is running!!!");
});

// API Endpoints
app.use("/task", taskRouter)


app.listen (port, () => {
    console.log("Server is running at",port)
})