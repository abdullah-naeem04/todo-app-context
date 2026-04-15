import { useState } from "react";
import { useTodoContext } from "../context/TodoContext";
const AddTodo = () => {
  const [text, setText] = useState("");
  const { addTodo } = useTodoContext();
  const handelAdd = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text);
    setText("");
  };
  return (
    <div className="py-5">
      <form onSubmit={handelAdd} action="">
        <div className="flex justify-center w-full ">
          <input
            className="w-2/3 px-4 py-2 border-none outline-none bg-[#CCCCCC] rounded-l-xl text-black/80 shadow-sm shadow-black/30"
            type="text"
            placeholder="Add Todo..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button className="bg-green-600 right-0 px-2 py-1 rounded-r-xl text-white cursor-pointer shadow-sm shadow-black/30">
            Add
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTodo;
