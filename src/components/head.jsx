function Head() {
    return (
        <div>
            <h1>To Do App</h1>
            <div className="container text-center">
                <div className="row">
                    <div className="col">
                        <input type="text" placeholder="Add a new task..." />
                    </div>
                    <div className="col">
                        <input type="date" />
                    </div>
                    <div className="col">
                        <button type="button" className="btn btn-success">Add Task</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Head;