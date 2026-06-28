import mongoose from "mongoose";

const Schema = mongoose.Schema;

const taskSchema = new Schema({
    title:{
        type: String,
        required: true,
        trim:true
    },
    description:{
        type:String,
        required: true,
        trim:true
    },
    status:{
        type:String,
        enum: ["Pending", "InProgress", "Completed"],
        default:"Pending"
    },
    priority:{
        type:String,
        enum:["Low", "Medium", "High"],
        default:"Medium"
    },
    dueDate:{
        type:Date
    },
},
{
        timestamps: true
    }
)

const Task = mongoose.model('Task', taskSchema);

export default Task;