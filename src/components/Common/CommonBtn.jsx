import React from "react";

const CommonBtn = ({ text, className }) => {
  return (
    <>
      <a
        href="#"
        className={`py-2 px-2.5 md:py-3.75 md:px-10.5 rounded-[10px] text-white text-[20px]  font-semibold leading-6.5 ${className}`}
      >
        {text}
      </a>
    </>
  );
};

export default CommonBtn;
