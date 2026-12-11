
import React, { useState } from "react";
import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function MainLayout() {
  const [isOpen, setIsOpen] = useState(false);

  const handleMenuClick = () => {
    setIsOpen(!isOpen);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onMenuClick={handleMenuClick} />

      <div className="flex min-h-[calc(100vh-4rem)]">
        <Sidebar
          isOpen={isOpen}
          onClose={handleClose}
        />

        <Outlet />
      </div>
    </div>
  );
}

export default MainLayout;
