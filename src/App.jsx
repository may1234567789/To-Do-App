import Head from './components/head.jsx'
import Task from './components/ToDoItem.jsx'
import AddToDoItems from './components/AddToDoItems.jsx'
import { useState } from 'react';
import TodoItemsContext from "./store/todoitems_store.jsx"

function App() {
  const todoItems = [
  ];

  const [items, setItems] = useState(todoItems);

  const onNewItem = (itemName, itemDate) => {
    setItems([...items, { name: itemName, date: itemDate }]);

  }

  const onDeleteClick = (itemName) => {
    const newToDoItems = todoItems.filter(item => item.name !== todoItems)
    setItems(newToDoItems)
    console.log(`Iteam Deleated ${itemName}`)
  }

  return (
    <TodoItemsContext.Provider value={[]}>
      <div>
        <Head onNewItem={onNewItem} />
        <AddToDoItems todoItems={items} onDeleteClick={onDeleteClick} />
      </div>
    </TodoItemsContext.Provider>
  )
}

export default App