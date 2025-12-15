import { useState } from "react";
import TodoItem from "./TodoItem";

function TodoList({ todos, setTodos, selectedGroup }) {
  const [text, setText] = useState("");
  const [search, setSearch] = useState("");

  const addTodo = () => {
    if (!text.trim()) return;
    setTodos([
      ...todos,
      { id: Date.now(), text, group: selectedGroup, done: false }
    ]);
    setText("");
  };

  const filtered = todos.filter(todo =>
    (selectedGroup === "All" || todo.group === selectedGroup) &&
    todo.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex-1 p-8">
      <h2 className="text-2xl font-bold mb-4">{selectedGroup} Tasks</h2>

      <input
        type="text"
        placeholder="Search..."
        className="w-full p-2 border rounded mb-4"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Add a task…"
          className="flex-1 p-2 border rounded"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          onClick={addTodo}
        >
          Add
        </button>
      </div>

      <ul className="space-y-2">
        {filtered.map(todo => (
          <TodoItem key={todo.id} todo={todo} todos={todos} setTodos={setTodos} />
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
