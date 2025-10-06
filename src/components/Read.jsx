import React from "react";
import { toast } from "react-toastify";

const Read = (props) => {
  const todos = props.todos;
  const settodos = props.settodos;
  const deleteHandler = (id) => {
    const filterTodos = todos.filter((todo) => todo.id != id);
    settodos(filterTodos);
    toast.error("Todo deleted!");
  };
  const render = todos.map((todo) => {
    return (
      <li
        key={todo.id}
        className="p-4 mb-2 bg-gray-700 flex justify-between rounded "
      >
        <span className=" text-2xl font-thin ">{todo.title}</span>
        <button
          className="text-sm text-red-400 active:scale-95 transition transform duration-10"
          onClick={() => deleteHandler(todo.id)}
        >
          Delete
        </button>
      </li>
    );
  });
  return (
    <div className="w-[40%] p-20  ">
      <h1 className="text-6xl  font-thin mb-20  ">
        <span className="text-red-400">Pending</span> Todos
      </h1>
      <ol>{render}</ol>
    </div>
  );
};

export default Read;
