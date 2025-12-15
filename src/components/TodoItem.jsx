function TodoItem({ todo, todos, setTodos }) {
  const toggleDone = () => {
    setTodos(
      todos.map(t =>
        t.id === todo.id ? { ...t, done: !t.done } : t
      )
    );
  };

  const editTodo = () => {
    const newText = prompt("Edit task:", todo.text);
    if (newText !== null) {
      setTodos(
        todos.map(t =>
          t.id === todo.id ? { ...t, text: newText } : t
        )
      );
    }
  };

  const deleteTodo = () => {
    if (confirm("Delete this task?")) {
      setTodos(todos.filter(t => t.id !== todo.id));
    }
  };

  return (
    <li className="bg-white p-4 rounded shadow flex justify-between items-center">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={todo.done}
          onChange={toggleDone}
          className="w-5 h-5"
        />
        <span className={todo.done ? "line-through text-gray-500" : ""}>
          {todo.text}
        </span>
      </div>

      <div className="flex gap-2">
        <button
          onClick={editTodo}
          className="px-3 py-1 text-sm bg-yellow-400 text-black rounded hover:bg-yellow-500"
        >
          Edit
        </button>

        <button
          onClick={deleteTodo}
          className="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700"
        >
          X
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
