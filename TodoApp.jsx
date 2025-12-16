import { useState } from "react";

function TodoApp(){
    const[task,setTask] = useState("")
    const[tasks,setTasks] = useState([])

    const addTask= () => {
        if(task.trim() === "")return;

        setTasks([...tasks,task])
        setTask("")
    }

    const deleteTask = (index) => {
        setTasks(tasks.filter((_,i) => i !== index))
    }
    return(
        <>
        <h2>Todo List</h2>


       <input
       type="text"
       placeholder="Enter a task"
       value={task}
       onChange={(e) => setTask(e.target.value)}
       />
       <button onClick={addTask}>Add Task</button>

       <ul>
        {tasks.map((item,index) => (
            <li key={index}>
                {item}
                <button onClick={() => deleteTask(index)}>Delete</button>

            </li> 
        ))}
       </ul>
        </>
    )
}
export default TodoApp