import React from 'react'

export default function Home() {
  return (
    
      <div className="h-screen flex flex-col fixed w-screen">
      <Navbar/>
      <div className="flex flex-1 bg-black ">
        <SideBar />
        <MainContent/>
      </div>
    </div>
   
  )
}
