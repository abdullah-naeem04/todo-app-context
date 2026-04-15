import { useState } from "react";
import { useTodoContext } from "../context/TodoContext";
const TodoList = () => {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const { todos, updateTodo, deleteTodo, ToggleComplete } = useTodoContext();
  const handleEditClick = (todo) => {
    if (todo.completed) return;
    if (editingId === todo.id) {
      // Save
      if (editText.trim() === "") return;
      updateTodo(todo.id, editText);
      setEditingId(null);
      setEditText("");
    } else {
      // Enter edit mode
      setEditingId(todo.id);
      setEditText(todo.text);
    }
  };
  return (
    <div className="w-full flex flex-col items-center">
      {todos.map((todo) => {
        return (
          <div
            key={todo.id}
            className={`my-4 h-5 flex items-center w-[calc(66.7%+45px)] py-7 px-5 rounded-lg shadow-sm shadow-black/30 gap-3  ease-in-out duration-150 ${todo.completed ? "bg-[#69bb5d] opacity-60" : "bg-[#d9cce1] opacity-100 "}`}
          >
            <input
              checked={todo.completed}
              onChange={() => ToggleComplete(todo.id)}
              disabled={editingId === todo.id}
              type="checkbox"
            />

            {editingId === todo.id ? (
              <input
                className={`w-[80%] bg-transparent outline-none`}
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                autoFocus
              />
            ) : (
              <p className={`w-[80%] ${todo.completed ? "line-through" : ""}`}>
                {todo.text}
              </p>
            )}
            <div className="inline-flex justify-end w-full gap-5">
              <button onClick={() => handleEditClick(todo)}>
                {editingId === todo.id ? "📁" : "✏️"}
              </button>
              <button onClick={() => deleteTodo(todo.id)}>❌</button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TodoList;
