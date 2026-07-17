import Task from './ToDoItem.jsx'
import { useContext } from 'react'
import TodoItemsContext from '../store/todoitems_store.jsx'
function addToDoItems({ todoItems, onDeleteClick }) {
    const TodoItemsfromContext = useContext(TodoItemsContext);
    console.log(`Items from context ${TodoItemsfromContext}`)
    return (
        <>
            {todoItems.map((item, index) => (
                <Task key={index} todoName={item.name} todoDate={item.date} onDeleteClick={onDeleteClick} />
            ))}
        </>
    )
}

export default addToDoItems;