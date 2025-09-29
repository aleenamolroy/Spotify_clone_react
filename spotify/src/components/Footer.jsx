import React from "react";

export default function Footer() {
  return (
    <footer className="bg-black text-white px-8 pt-10 pb-20">
      <hr className="border-t border-neutral-800 mb-10" />
      <div className="grid grid-cols-4  text-sm mb-10 ">
        <div>
          <h4 className="font-bold  mb-2">Company</h4>
          <ul>
            <li className="mb-2 text-gray-400">About</li>
            <li className="mb-2 text-gray-400">Jobs</li>
            <li className="text-gray-400">For the Record</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold  mb-2">Community</h4>

          <ul>
            <li className="mb-2 text-gray-400"> For Artists</li>
            <li className="mb-2 text-gray-400">Developers</li>
            <li className="text-gray-400">Advertising</li>
            <li className="text-gray-400">Investors</li>
            <li className="text-gray-400">Vendors</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold  mb-2">Useful links</h4>

          <ul>
            <li className="mb-2 text-gray-400"> Support</li>
            <li className="mb-2 text-gray-400">Free Mobile App</li>
            <li className="text-gray-400">Popular by Country</li>
            <li className="text-gray-400">Import your music</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold  mb-2">Spotify Plans</h4>

          <ul>
            <li className="mb-2 text-gray-400"> Premium Individual</li>
            <li className="mb-2 text-gray-400">Premium Duo</li>
            <li className="text-gray-400">Premium Family</li>
            <li className="text-gray-400">Premium Student</li>
            <li className="text-gray-400">Spotify Free</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
