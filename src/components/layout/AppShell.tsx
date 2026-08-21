import React from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { NavRail } from '../navigation/NavRail';
import { BottomNav } from '../navigation/BottomNav';
import { ThemeToggle } from '../common/ThemeToggle';

export const AppShell: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isChat = pathname.startsWith('/chat/');

  return (
    <div className="min-h-screen bg-[#FAFAFC] dark:bg-[#0B0B0E] text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
      {/* Desktop Fixed Left Rail (230px) */}
      <NavRail />

      {/* Mobile Top Header with Theme Toggle */}
      <div className="lg:hidden sticky top-0 z-40 flex items-center justify-between px-4 py-3 bg-white/90 dark:bg-[#0B0B0E]/90 backdrop-blur-md border-b border-[#E2E4E9] dark:border-[#23262F]">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="w-6 h-6 rounded-[5px] bg-[#0F172A] dark:bg-[#1A1C23] text-white flex items-center justify-center font-display font-bold text-xs">
            R
          </div>
          <span className="font-display font-bold text-base text-[#0F172A] dark:text-[#F8FAFC]">
            reconnect
          </span>
        </button>
        <ThemeToggle size="sm" />
      </div>

      {/* Main Content Area */}
      <main
        id="main-content"
        className="lg:ml-[230px] min-h-screen transition-all"
        style={{
          paddingBottom: isChat ? 0 : 'calc(68px + env(safe-area-inset-bottom))',
        }}
      >
        <Outlet />
      </main>

      {/* Mobile Bottom Nav */}
      {!isChat && <BottomNav />}
    </div>
  );
};
