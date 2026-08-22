import React, { useState, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { NavRail } from '../navigation/NavRail';
import { BottomNav } from '../navigation/BottomNav';
import { ThemeToggle } from '../common/ThemeToggle';
import { CommandPalette } from '../navigation/CommandPalette';
import { QRPortalModal } from '../events/QRPortalModal';
import { ShapeGrid } from '../ui/ShapeGrid';
import { mockEvents } from '../../data/mockEvents';
import { Search } from 'lucide-react';

export const AppShell: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isChat = pathname.startsWith('/chat/');
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);

  // Global shortcut: Cmd+K / Ctrl+K or / (when not typing in form inputs)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isInput =
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      } else if (e.key === '/' && !isInput) {
        e.preventDefault();
        setIsCommandOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFC] dark:bg-[#0B0B0E] text-[#0F172A] dark:text-[#F8FAFC] transition-colors relative overflow-x-hidden">
      {/* Interactive Global React Bits ShapeGrid Canvas Background */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-40 dark:opacity-45">
        <ShapeGrid
          speed={0.45}
          squareSize={42}
          direction="diagonal"
          borderColor="rgba(245, 158, 11, 0.12)"
          hoverFillColor="rgba(245, 158, 11, 0.28)"
          shape="hexagon"
          hoverTrailAmount={6}
        />
      </div>

      {/* Desktop Fixed Left Rail (230px) */}
      <NavRail onOpenCommand={() => setIsCommandOpen(true)} />

      {/* Mobile Top Header with Theme Toggle & Command Search */}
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
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsCommandOpen(true)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#F1F5F9] dark:bg-[#1A1C23] text-[#64748B] dark:text-[#94A3B8] font-mono text-xs border border-[#E2E8F0] dark:border-[#23262F] cursor-pointer"
            aria-label="Search"
          >
            <Search size={12} />
            <span>⌘K</span>
          </button>
          <ThemeToggle size="sm" />
        </div>
      </div>

      {/* Main Content Area */}
      <main
        id="main-content"
        className="lg:ml-[230px] min-h-screen transition-all relative z-10"
        style={{
          paddingBottom: isChat ? 0 : 'calc(68px + env(safe-area-inset-bottom))',
        }}
      >
        <Outlet />
      </main>

      {/* Mobile Bottom Nav */}
      {!isChat && <BottomNav />}

      {/* Global Command Palette */}
      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onOpenQR={() => setIsQRModalOpen(true)}
      />

      {/* Global QR Portal Simulation */}
      <QRPortalModal
        isOpen={isQRModalOpen}
        onClose={() => setIsQRModalOpen(false)}
        event={mockEvents[0]}
        onCheckInSuccess={() => navigate(`/events/${mockEvents[0].id}`)}
      />
    </div>
  );
};
export default AppShell;
