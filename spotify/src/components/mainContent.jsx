import React from "react";
import Card from "./card";
import song from "../data/song.js";
import artists from "../data/artists.js";
import CardArtist from "./CardArtist.jsx";
import movie from "../data/movies.js";
export default function MainContent() {
  return (
    <main className="ml-90 mt-16 p-6 bg-gray-800 text-white min-h-screen w-full  ">
      <section className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Trending Songs</h2>
          <button className="text-gray-400 hover:underline">Show all</button>
        </div>
        <div className="flex overflow-x-scroll gap-4 hide-scrollbar">
          {song.map((song, i) => (
            <Card
              key={i}
              title={song.title}
              artist={song.artist}
              imageurl={song.imageurl}
            />
          ))}
        </div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold mt-12">Popular artists</h2>
        </div>
        <div className="flex overflow-x-scroll gap-4 hide-scrollbar">
          {artists.map((artist, i) => (
            <CardArtist key={i} name={artist.name} imgurl={artist.imgurl} />
          ))}
        </div>
        <div className="flex justify-between items-center mb-4 mt-14">
          <div className="flex overflow-x-scroll gap-4 hide-scrollbar">
            {movie.map((movie, i) => (
              <Card
                key={i}
                title={movie.name}
                artist={movie.artists}
                imageurl={movie.imgurl}
              />
            ))}
          </div>
        </div>
        <div className="w-full mt-10">
          <hr className="border-t border-gray-500 w-[69rem]" />
        </div>
        <div className="grid grid-cols-4  text-sm mb-10 w-1/2 mt-4">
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
        <div className="w-full mt-10">
          <hr className="border-t border-gray-500 w-[69rem]" />
        </div>
      </section>
    </main>
  );
}
