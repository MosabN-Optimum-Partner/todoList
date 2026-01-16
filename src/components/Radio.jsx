import React from "react";

const Radio = ({ category, ischecked, ...rest }) => {
  const capitalize = (word) => {
    return word.charAt(0).toUpperCase() + word.slice(1);
  };
  return (
    <>
      <input
        type="radio"
        name="category"
        checked={ischecked}
        id={category}
        value={category}
        {...rest}
      />
      <label htmlFor={category}>{capitalize(category)}</label>
    </>
  );
};

export default Radio;
