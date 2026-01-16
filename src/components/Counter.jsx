import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  const handleCount = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <button className="counter" onClick={handleCount}>add</button>
      {count}
    </div>
  );
};

export default Counter;
