import React, { use } from "react";
import { useState } from "react";
import "./todos.css";
import Todo from "./Todo";
import Radio from "./Radio";

const Todos = () => {
  const [inputValue, setInputValue] = useState("");
  const [category, setCategory] = useState("all");
  const [todos, setTodos] = useState([]);

  const saveChanges = (text, index) => {
    const updatedTodos = todos.map((item, i) => {
      return i === index ? { ...item, todo: text } : item;
    });
    setTodos(updatedTodos);
  };

  const deleteTodo = (index) => {
    setTodos(
      todos.filter((_, i) => {
        return i !== index;
      })
    );
  };

  const changeCategory = (e) => {
    setCategory(e.target.value);
  };

  const addTodos = () => {
    if (inputValue.trim() == "" || !inputValue.trim()) return;
    const newTodo = { done: false, todo: inputValue.trim() };
    setTodos([...todos, newTodo]);
    setInputValue("");
  };

  const markAsDone = (isChecked, index) => {
    const newArray = todos.map((todo, i) => {
      return i === index ? { ...todo, done: isChecked } : todo;
    });
    setTodos(newArray);
  };

  const filteredTodos = todos.filter((item) => {
    return category === "done"
      ? item.done
      : category === "active"
      ? !item.done
      : true;
  });
  return (
    <div className="todos">
      <div className="wrapper">
        <Radio
          category="all"
          ischecked={category === "all"}
          onChange={changeCategory}
        />

        <Radio
          category="done"
          ischecked={category === "done"}
          onChange={changeCategory}
        />

        <Radio
          category="active"
          ischecked={category === "active"}
          onChange={changeCategory}
        />
      </div>

      <input
        value={inputValue}
        type="text"
        onChange={(e) => {
          setInputValue(e.target.value);
        }}
      />
      <button onClick={addTodos}>Add</button>
      <button
        onClick={() => {
          console.log(category);
          console.log(todos);
        }}
      >
        logs
      </button>
      <div>
        {filteredTodos.map(({ done, todo }, index) => {
          return (
            <Todo
              key={`${index}${todo}`}
              todo={todo}
              done={done}
              index={index}
              deleteTodo={() => deleteTodo(index)}
              onSave={(text) => saveChanges(text, index)}
              markAsDone={(value) => markAsDone(value, index)}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Todos;
