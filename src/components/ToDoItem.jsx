function Task({ todoName, todoDate }) {

    return (
        <div>
            <div class="row border border-dark p-2 m-2">
                <div class="col">
                    {todoName}
                </div>
                <div class="col">
                    {todoDate}
                </div>
                <div class="col">
                    <button type="button" class="btn btn-danger">Delete</button>
                </div>
            </div>
        </div>
    )
}
export default Task;