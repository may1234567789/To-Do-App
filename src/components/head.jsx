import { useState } from "react";

function Head({ onNewItem }) {
    const [taskName, setTaskName] = useState("");
    const [taskDate, setTaskDate] = useState("");

    const handleNameChange = (e) => {
        setTaskName(e.target.value);
    }

    const handleDateChange = (e) => {
        setTaskDate(e.target.value);
    }

    return (
        <div>
            <h1>To Do App</h1>
            <div className="container text-center">
                <div className="row">
                    <div className="col">
                        <input type="text" placeholder="Add a new task..." name="taskName" value={taskName} onChange={handleNameChange} />
                    </div>
                    <div className="col">
                        <input type="date" name="taskDate" value={taskDate} onChange={handleDateChange} />
                    </div>
                    <div className="col">
                        <button onClick={() => onNewItem(taskName, taskDate, setTaskName(""), setTaskDate(""))} type="button" className="btn btn-success">Add Task</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Head;