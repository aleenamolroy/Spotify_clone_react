import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import home from "../assets/home.png";
import search from "../assets/search.png"
import download from "../assets/download.png"
export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-black text-white fixed w-full z-20 overflow-x-hidden">
      <div className="flex items-center space-x-2">
        <Link to="/">
          <img src={logo} alt="logo" className="h-8" />
        </Link>
        <Link>
          <img src={home} alt="home" className="h-12" />
        </Link>
        <input type="text"  placeholder="What do you want to play?" className="bg-gray-800 p-3 px-11 rounded-full hover:bg-gray-700 "/>
        <button><img src={search} alt="" className="w-10 h-10 absolute  left-40 top-5 p-2" /></button>
      </div>
      <div className="flex items-center space-x-3 text-gray-400">
        <h5>Premium Support Download</h5>
        <h5>|</h5>
        <Link className="flex items-center space-x-0">
        <img src={download} alt="" className="bg-black" />
        <p className="text-sm font-bold text-gray-400">inastall App</p>
        </Link>
        <button className="font-bold text-sm text-gray-400">signUp</button>
        <button className="bg-white text-black rounded-full w-20 font-bold p-2">Login</button>
      </div>
    </nav>
  );
}
