import React from "react";
import Todo from "./Counter";
import Counter from "./Counter";
import { useState } from "react";
import Todos from "./Todos";

const Container = () => {
  const [isDark, setIsDark] = useState(true);
  const handleThemeChange = () => {
    setIsDark(!isDark);
  };
  return (
    <div className={`content ${isDark ? "dark" : "light"}`}>
      <button onClick={handleThemeChange}>Change Theme</button>
      <Counter />
      <Todos />
    </div>
  );
};

export default Container;
