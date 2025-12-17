import React from "react";
import './App.css';
import BottomNavbar from "./components/BottomNavbar";
import { Outlet } from "react-router-dom";

function App() {
  return (
    <div className="App">
      <BottomNavbar />
      <Outlet />   {/* This will load Home, About, Services, Products... */}
    </div>
  );
}

export default App;
