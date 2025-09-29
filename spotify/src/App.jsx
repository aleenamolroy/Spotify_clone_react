import { useState } from "react";
import Navbar from "./components/navbar";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import SideBar from "./components/sidebar";
import MainContent from "./components/mainContent";
import Footer from "./components/Footer";
function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen flex flex-col  w-screen overscroll-x-none bg-gray-900">
      <Navbar/>
      <div className="flex flex-1 bg-black overflow-x-hidden ">
        <SideBar />
        <MainContent/>
      </div>
              

    </div>
  );
}

export default App;
