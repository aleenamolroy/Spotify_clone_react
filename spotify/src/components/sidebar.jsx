import React from "react";
import plus from "../assets/plus.png";
import web from "../assets/web.png"
export default function SideBar() {
  return (
    <aside className="w-80 bg-gray-900 text-white h-screen p-4 fixed ">
      <div className="mt-20 items-center flex justify-between">
        <h2 className=" font-bold  text-amber-50">Your Library</h2>
        <button>
          <img src={plus} alt="" />
        </button>
      </div>
      <div className="mt-4 rounded-md  py-4 px-4 overflow-y-auto h-72 ">
        <div className="bg-gray-800 rounded-md p-4 mb-4">
          <h3 className="font-bold text-sm mb-2">Create your first Playlist</h3>
          <p className="text-xs text-gray-400 mb-4">
            It's easy, we'll help you
          </p>
          <button className="bg-white text-black px-4 py-2 rounded-full text-sm font-semibold">
            Creat Playlist
          </button>
        </div>
        <div className="bg-gray-800 rounded-md p-4 mb-4">
          <h3 className="font-bold text-sm mb-2">
            Let's find some podcast to follow
          </h3>
          <p className="text-xs text-gray-400 mb-2">
            we'll keep you updated on new episodes
          </p>
          <button className="bg-white text-black font-semibold rounded-full px-4 py-2 text-sm">
            Browse podecasts
          </button>
        </div>
      </div>
      <div className="mt-8">
        <div className="flex flex-wrap gap-3 mt-4 text-xs text-gray-400">
          <a href="#" >
            Legal
          </a>
          <a href="#">Sefty & privacy center</a>
          <a href="#">
            Privacy Policy
          </a>
          <a href="#">
            Cookies
          </a>
          <a href="#">
            About Ads
          </a>
          <a href="#">
            Accessibility
          </a>
        </div>
        <div className="mt-4">
            <a href="#" className="font-bold text-white hover:underline">Cookies</a>
        </div>
        <div className="mt-4">
            <button className="outline-1 rounded-full w-30 px-2 py-3 flex gap-1">
                <img src={web} alt=""/> English 
            </button>
        </div>
      </div>
    </aside>
  );
}
