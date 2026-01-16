import React from "react";
import { useState } from "react";

const Todo = ({ todo, done, index, deleteTodo, onSave, markAsDone }) => {
  const [updatedValue, setUpdatedValue] = useState("");
  const [updatingIndex, setUpdatingIndex] = useState(null);

  const updateTodo = (index) => {
    setUpdatingIndex(index);
    setUpdatedValue(todo);
  };

  return (
    <div className="todo">
      {updatingIndex === index ? (
        <>
          <input
            type="text"
            value={updatedValue}
            onChange={(e) => setUpdatedValue(e.target.value)}
          />
          <button
            className="todo-button done"
            onClick={() => {
              onSave(updatedValue);
              setUpdatingIndex(null);
            }}
          >
            Done
          </button>
          <button onClick={() => setUpdatingIndex(null)}>Cancel</button>
        </>
      ) : (
        <>
          <p className={done ? "lined" : null}>
            <input
              checked={done}
              type="checkbox"
              onChange={(e) => {
                markAsDone(e.target.checked, index);
              }}
            />
            {todo}
          </p>
          <button onClick={() => updateTodo(index)}>Update</button>
          <button onClick={() => deleteTodo(index)}>Delete</button>
        </>
      )}
    </div>
  );
};

export default Todo;
