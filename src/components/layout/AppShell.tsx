import React from 'react';
import { Outlet } from 'react-router-dom';
import { NavRail } from '../navigation/NavRail';
import { BottomNav } from '../navigation/BottomNav';

export const AppShell: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F7F4EE]">
      {/* Desktop rail */}
      <NavRail />

      {/* Main content */}
      <main
        className="md:ml-[200px] min-h-screen pb-20 md:pb-0"
        id="main-content"
      >
        <Outlet />
      </main>

      {/* Mobile bottom nav */}
      <BottomNav />
    </div>
  );
};
