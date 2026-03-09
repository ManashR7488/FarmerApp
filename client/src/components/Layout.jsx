import React from 'react';
import BottomNavigation from './BottomNavigation';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-farmer-white pb-20 relative overflow-hidden">
      <main className="flex-1 w-full max-w-md mx-auto relative z-10">
        <Outlet />
      </main>
      <BottomNavigation />
    </div>
  );
};

export default Layout;
