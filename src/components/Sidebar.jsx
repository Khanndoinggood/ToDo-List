function Sidebar({ groups, setGroups, setSelectedGroup }) {
  const addGroup = () => {
    const name = prompt("Enter new group:");
    if (name) setGroups([...groups, name]);
  };

  return (
    <div className="w-60 bg-gray-100 p-4 shadow-md border-r">
      <h3 className="text-lg font-bold mb-4">Groups</h3>

      <div className="space-y-2">
        {groups.map((g, i) => (
          <button
            key={i}
            className="block w-full text-left p-2 rounded hover:bg-gray-200"
            onClick={() => setSelectedGroup(g)}
          >
            {g}
          </button>
        ))}
      </div>

      <button
        onClick={addGroup}
        className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        + Add Group
      </button>
    </div>
  );
}

export default Sidebar;
