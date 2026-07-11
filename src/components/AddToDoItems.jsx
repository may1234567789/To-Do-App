import Task from './ToDoItem.jsx'

function addToDoItems({ todoItems, onDeleteClick }) {
    return (
        <>
            {todoItems.map((item, index) => (
                <Task key={index} todoName={item.name} todoDate={item.date} onDeleteClick={onDeleteClick} />
            ))}
        </>
    )
}

export default addToDoItems;