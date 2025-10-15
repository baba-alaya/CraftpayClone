import { useState } from "react";
// import { useRef, useState } from "react";

import { BiSolidHide } from "react-icons/bi";
import { BiShowAlt } from "react-icons/bi";

// version 1
// function Input({ children, type = "text" }) {
//   const ref = useRef();
//   const [types, setTypes] = useState("password");

//   function handleClick() {
//     console.log(ref.current.type === "password", ref.current);
//     if (ref.current.type === "password") {
//       ref.current.setAttribute("type", "text");
//       setTypes("text");
//       return;
//     }

//     if (ref.current.type === "text")
//       ref.current.setAttribute("type", "password");
//   }

//   return (
//     <div className="relative mt-5 h-10 w-full">
//       {type === "password" && (
//         <span onClick={handleClick} className="absolute right-1 bottom-2 z-30">
//           {types === "password" ? (
//             <BiShowAlt className="text-2xl" />
//           ) : (
//             <BiSolidHide className="text-2xl" />
//           )}
//         </span>
//       )}
//       <input
//         type={type}
//         autoComplete="true"
//         ref={ref}
//         placeholder={children}
//         className="bg-light placeholder:text-secondary focus:outline-primary relative h-full w-full rounded-md border-none pl-2 focus:border-hidden"
//       />
//     </div>
//   );
// }

// version 2
function Input({ children, type = "text", onChange, value, disabled }) {
  const [inputType, setInputType] = useState(true);

  function handleClick() {
    setInputType((inputType) => !inputType);
  }

  function handleChange(e) {
    onChange?.(e);
  }

  return (
    <div className="relative mt-5 h-10 w-full">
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
        disabled={disabled || false}
        required
        value={value}
        onChange={handleChange}
        type={type === "password" ? (inputType ? "password" : "text") : type}
        autoComplete="true"
        placeholder={children}
        className="bg-light placeholder:text-secondary focus:outline-primary relative h-full w-full rounded-md border-none pl-2 focus:border-hidden disabled:cursor-not-allowed"
      />
    </div>
  );
}

export default Input;
