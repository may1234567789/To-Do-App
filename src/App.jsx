import Head from './components/head.jsx'
import Task from './components/ToDoItem.jsx'
import AddToDoItems from './components/AddToDoItems.jsx'

function App() {
  const todoItems = [
    { name: "Buy Milk", date: "12/07/24" },
    { name: "Walk the Dog", date: "13/07/24" },
    { name: "Read a Book", date: "14/07/24" }
  ];
  return (
    <div>
      <Head />
      <AddToDoItems todoItems={todoItems} />
    </div>
  )
}

export default App