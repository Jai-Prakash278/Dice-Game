import React from "react";
import { NavLink } from "react-router-dom";

const Button = (props) => {
  return (
    <div>
      <NavLink to={props.to || "/"}>
        <button
          className={
            props.isOutline
              ? "py-2 px-4 w-[180px] max-w-[180px] border-1 rounded-md font-medium cursor-pointer hover:bg-gray-200 transition-all duration-300 ease-in-out"
              : "py-2 px-4 w-[180px] max-w-[180px] bg-black text-white rounded-md font-medium cursor-pointer hover:bg-gray-700 transition-all duration-300 ease-in-out"
          }
          onClick={props.reset}
        >
          {props.text}
        </button>
      </NavLink>
    </div>
  );
};

export default Button;
