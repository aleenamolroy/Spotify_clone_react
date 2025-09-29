import { Play } from 'lucide-react'
import React from 'react'

export default function CardArtist({name,imgurl}) {
  return (
    <div className='group relative bg-gray-800 rounded-md p-4 hover:bg-gray-700 flex-shrink-0 w-56'>
      <div className='w-full h-45 rounded-full mb-3 overflow-hidden bg-gray-600'>
        <img src={imgurl} alt={name} />
      </div>
      <h3 className='text-sm font-semibold'>{name}</h3>
      <p className='text-xs font-semibold text-gray-400'>Artist</p>
      <button className='absolute bottom-20 right-6 bg-green-500 text-black p-3 rounded-full opacity-0 group-hover:opacity-100 transition duration-300 shadow-lg hover:scale-105'><Play size={20} fill='black' /></button>
    </div>
  )
}
