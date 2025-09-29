import React from "react";
import { Play } from "lucide-react";
export default function Card({title, artist, imageurl}){
    return(
        <div className="group relative bg-gray-800 rounded-md p-4 hover:bg-gray-700 cursor-pointer transition  flex-shrink-0 w-56">
            <div className="w-full h-32 rounded mb-3 overflow-hidden bg-gray-600"> 
                <img src={imageurl} alt={title}         className="w-full h-48 object-cover rounded-lg"/>
            </div>
            <h3 className="text-sm font-semibold">{title}</h3>
            <p className="text-xs text-gray-400">{artist}</p>
            <button className="absolute bottom-20 right-6 bg-green-500 text-black p-3 rounded-full opacity-0 group-hover:opacity-100 transition duration-600 shadow-lg hover:scale-105"><Play size={20} fill="black" /></button>
        </div>
    )
}
