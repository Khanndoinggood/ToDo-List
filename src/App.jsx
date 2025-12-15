import { useState } from "react";
import Sidebar from "./components/Sidebar";
import TodoList from "./components/TodoList";

function App() {
  const [groups, setGroups] = useState(["All", "Work", "Personal"]);
  const [selectedGroup, setSelectedGroup] = useState("All");
  const [todos, setTodos] = useState([]);

  return (
    <div className="flex h-screen">

      <Sidebar 
        groups={groups}
        setSelectedGroup={setSelectedGroup}
        setGroups={setGroups}
      />

      <TodoList
        todos={todos}
        setTodos={setTodos}
        selectedGroup={selectedGroup}
      />
    </div>
  );
}

export default App;
