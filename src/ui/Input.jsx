import React, { useState } from "react";

import { BiSolidHide } from "react-icons/bi";
import { BiShowAlt } from "react-icons/bi";

const Input = React.forwardRef(function Input(
  {
    children,
    type = "text",
    onChangeInput,
    value,
    disabled,
    onChange,
    name,
    error,
  },
  ref,
) {
  const [inputType, setInputType] = useState(true);

  function handleClick() {
    setInputType((inputType) => !inputType);
  }

  function handleChange(e) {
    onChangeInput?.(e);
  }

  return (
    <div className="relative mt-6 h-10 w-full">
      {type === "password" && (
        <span onClick={handleClick} className="absolute right-1 bottom-2 z-30">
          {inputType ? (
            <BiShowAlt className="text-primary cursor-pointer text-2xl" />
          ) : (
            <BiSolidHide className="text-primary cursor-pointer text-2xl" />
          )}
        </span>
      )}
      <input
        disabled={disabled}
        name={name}
        value={value}
        onChange={onChangeInput ? handleChange : onChange}
        type={type === "password" ? (inputType ? "password" : "text") : type}
        autoComplete="true"
        placeholder={children}
        ref={ref}
        className="input"
      />
      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  );
});

export default Input;
