import React from "react";
import BottomNavbar from "./components/BottomNavbar"; // correct path
import Connect from "./Connect"; // correct path

function Layout({ children }) {
  return (
    <>
      {children}       {/* Page content goes here */}
      <BottomNavbar />  {/* Bottom navigation */}
      <Connect />       {/* Footer */}
    </>
  );
}

export default Layout;
