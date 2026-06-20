import React from 'react'
import { Link } from 'react-router';
import { FaMoon } from "react-icons/fa";

const Header = () => {
  return (
    <div className="bg-bg-100 flex justify-between items-center h-16 p-6">
      <img src="./public/download.png" className="h-11 w-11 " />
      <div className="flex items-center gap-4">
        <Link to="/">Home</Link>
        <Link to="/About">About</Link>
        <button>
          <FaMoon />
        </button>
      </div>
    </div>
  );
}

export default Header