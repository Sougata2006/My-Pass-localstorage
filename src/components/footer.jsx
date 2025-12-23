import React from "react";

const footer = () => {
  return (
    <div className="bg-black p-2">
      <div className="logo text-3xl font-bold text-white text-center cursor-pointer">
        <span className="text-blue-500">&lt;</span>
        My-
        <span className="text-blue-500">Pass/&gt;</span>
      </div>
      <p className="text-white text-mg text-center mb-2">
        Your Own Secure Password Manager
      </p>
      <p className="text-white text-center font-bold">
        Created with ❤️ by Sougata Paul
      </p>
    </div>
  );
};

export default footer;
