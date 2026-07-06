import Task from './ToDoItem.jsx'

function addToDoItems({ todoItems }) {
    return (
        <>
            {todoItems.map((item, index) => (
                <Task key={index} todoName={item.name} todoDate={item.date} />
            ))}
        </>
    )
}

export default addToDoItems;