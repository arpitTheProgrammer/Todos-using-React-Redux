import React, { useState } from "react";
import { addTodo, removeTodo } from "../features/todoSlice";
import { useDispatch } from "react-redux";
import './addTodo.css'

const AddTodo = () => {
  const [input, setInput] = useState("");
  const dispatch = useDispatch();
  const HandleSubmit = (e) => {
    e.preventDefault();
    dispatch(addTodo(input));
    setInput("");
  };

  return (
    <>
      <form className="container-input" onSubmit={HandleSubmit}>
        <input
          type="text"
          value={input}
          placeholder="Todos...."
          onChange={(e) => setInput(e.target.value)}
          className="todo-input"
        />

        <button type="submit">Add</button>
      </form>
    </>
  );
};

export default AddTodo;
