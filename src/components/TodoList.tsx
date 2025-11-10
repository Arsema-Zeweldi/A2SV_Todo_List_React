import React, { useState } from "react";
import { FaTrashCan, FaPen, FaCheck } from "react-icons/fa6";
import type TodoListItem from "../todo_interface";
import TodoListFunctions from "../todo_functions";
import "../styles/TodoList.css";

const TodoList = () => {
  const [todos, setTodos] = useState<TodoListItem[]>(
    TodoListFunctions.allItems()
  );
  const [inputValue, setInputValue] = useState<string>("");
  const [editInputSlot, seteditInputSlot] = useState<number | null>(null);
  const [editedTitle, setEditedTitle] = useState<string>("");
  const handleAddTodo = () => {
    if (inputValue.trim() === "") return;
    const newTodo: TodoListItem = {
      id: Date.now(),
      title: inputValue,
      completed: false,
    };
    TodoListFunctions.addItem(newTodo);
    setTodos(TodoListFunctions.allItems());
    setInputValue("");
  };

  const handleUpdate = (id: number) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;
    const updatedTodo = { ...todo, completed: !todo.completed };
    TodoListFunctions.updateItem(updatedTodo);
    setTodos(TodoListFunctions.allItems());
  };

  const handleEditBtn = (id: number) => {
    seteditInputSlot(id);
  };

  const handleUpdateTitle = (id: number, newTitle: string) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;
    const updatedTodo = { ...todo, title: newTitle };
    TodoListFunctions.updateItem(updatedTodo);
    setTodos(TodoListFunctions.allItems());
    seteditInputSlot(null);
  };

  const handleDeleteTodo = (id: number) => {
    const confirm = window.confirm(
      "Are you sure you want to delete this item?"
    );
    if (!confirm) return;
    TodoListFunctions.deleteItem(id);
    setTodos(TodoListFunctions.allItems());
  };

  return (
    <div className="wrapper">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        className="add-input"
      />
      <button onClick={handleAddTodo} className="add-btn">
        Add Todo
      </button>

      <h2>Todo List Items:</h2>
      <ul className="items">
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.title}{" "}
            <div className="tooltip" onClick={() => handleUpdate(todo.id)}>
              <FaCheck className="check-mark" />
              <span className="tooltip-text">Mark complete</span>
            </div>
            <div className="edit-del-btns">
              <div className="tooltip" onClick={() => handleEditBtn(todo.id)}>
                <FaPen className="edit-pen" />
                <span className="tooltip-text">Edit item</span>
              </div>
              <div
                className="tooltip"
                onClick={() => handleDeleteTodo(todo.id)}
              >
                <FaTrashCan className="del-btn" />
                <span className="tooltip-text">Delete item</span>
              </div>
            </div>
            {editInputSlot === todo.id ? (
              <>
                <input
                  type="text"
                  placeholder="Enter new title"
                  onChange={(e) => setEditedTitle(e.target.value)}
                  className="edit-input"
                />
                <button onClick={() => handleUpdateTitle(todo.id, editedTitle)}>
                  save
                </button>
              </>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
};
export default TodoList;
