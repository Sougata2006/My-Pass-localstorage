import React from "react";

const navbar = () => {
  return (
    <nav className="bg-transparent flex justify-between items-center px-10 py-6 h-15 mb-3">
      <div className="logo text-2xl md:text-3xl font-bold text-white cursor-pointer">
        <span className="text-blue-500">&lt;</span>
        My-
        <span className="text-blue-500">Pass/&gt;</span>
      </div>

      {/* <ul>
        <li className='flex gap-5 '>
          <a
            href="#"
            className="group relative inline-block text-white"
          >
            Home
            <span className="absolute left-1/2 -bottom-1 h-0.5 w-0 bg-indigo-500 transition-all duration-300 group-hover:w-3/6"></span>
            <span className="absolute right-1/2 -bottom-1 h-0.5 w-0 bg-indigo-500 transition-all duration-300 group-hover:w-3/6"></span>
          </a>
          <a
            href="#"
            className="group relative inline-block text-white"
          >
            About us
            <span className="absolute left-1/2 -bottom-1 h-0.5 w-0 bg-indigo-500 transition-all duration-300 group-hover:w-3/6"></span>
            <span className="absolute right-1/2 -bottom-1 h-0.5 w-0 bg-indigo-500 transition-all duration-300 group-hover:w-3/6"></span>
          </a>
          <a
            href="#"
            className="group relative inline-block text-white"
          >
            Contact us
            <span className="absolute left-1/2 -bottom-1 h-0.5 w-0 bg-indigo-500 transition-all duration-300 group-hover:w-3/6"></span>
            <span className="absolute right-1/2 -bottom-1 h-0.5 w-0 bg-indigo-500 transition-all duration-300 group-hover:w-3/6"></span>
          </a>
        </li>
      </ul> */}

      <a href="https://github.com/Sougata2006" target="_blank">
        <div className="flex justify-center items-center gap-2 cursor-pointer">
          <img
            className="w-10 rounded-full"
            src="public/icons/github.jpg"
            alt="Github"
          />
          <p className="text-white font-bold">Github</p>
        </div>
      </a>
    </nav>
  );
};

export default navbar;
