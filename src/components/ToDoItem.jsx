function Task({ todoName, todoDate, onDeleteClick }) {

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
                    <button type="button" class="btn btn-danger" onClick={() => onDeleteClick(todoName)}>Delete</button>
                </div>
            </div>
        </div>
    )
}
export default Task;