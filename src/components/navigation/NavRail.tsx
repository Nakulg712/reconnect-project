import React, { useMemo } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Compass, CalendarDays, Sparkles, Link2, Code2, Plus, QrCode, Search } from 'lucide-react';
import { Avatar } from '../common/Avatar';
import { ThemeToggle } from '../common/ThemeToggle';

interface NavRailProps {
  onOpenCommand?: () => void;
}

const NAV_ITEMS = [
  { to: '/explore', label: 'Explore', icon: Compass },
  { to: '/my-events', label: 'My Events', icon: CalendarDays },
  { to: '/discover', label: 'Shared Ground', icon: Sparkles },
  { to: '/skills', label: 'Craft & Stack', icon: Code2 },
  { to: '/connections', label: 'Connections', icon: Link2 },
];

function readProfile(): { name: string; role: string; initials: string } {
  try {
    const raw = localStorage.getItem('reconnect:profile');
    if (!raw) return { name: 'Aarav Mehta', role: 'Staff Designer', initials: 'AM' };
    const p = JSON.parse(raw) as { name?: string; role?: string };
    const name = (p.name ?? 'Aarav Mehta').trim();
    const role = (p.role ?? 'Staff Designer').trim();
    const parts = name.split(/\s+/).filter(Boolean);
    const initials =
      parts.length === 1
        ? parts[0].slice(0, 2).toUpperCase()
        : (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    return { name, role, initials };
  } catch {
    return { name: 'Aarav Mehta', role: 'Staff Designer', initials: 'AM' };
  }
}

export const NavRail: React.FC<NavRailProps> = ({ onOpenCommand }) => {
  const location = useLocation();
  const profile = useMemo(readProfile, []);

  return (
    <nav
      className="hidden lg:flex flex-col w-[230px] min-h-screen bg-white dark:bg-[#0B0B0E] border-r border-[#E2E4E9] dark:border-[#23262F] fixed left-0 top-0 bottom-0 z-30 py-6 px-4 select-none shadow-xs transition-colors"
      aria-label="Main navigation"
    >
      {/* Brand Header with Compact Theme Toggle Utility */}
      <div className="flex items-center justify-between mb-5 px-2">
        <NavLink
          to="/"
          className="flex items-center gap-2.5 group"
          aria-label="Reconnect home"
        >
          <div className="w-7 h-7 rounded-[6px] bg-[#0F172A] dark:bg-[#1A1C23] border border-transparent dark:border-[#23262F] flex items-center justify-center text-white font-display font-bold text-sm shadow-xs group-hover:bg-[#F59E0B] group-hover:text-[#0B0B0E] transition-colors">
            R
          </div>
          <span className="font-display font-bold text-lg text-[#0F172A] dark:text-[#F8FAFC] tracking-tight">
            reconnect
          </span>
        </NavLink>

        <div className="flex items-center gap-2">
          <ThemeToggle size="sm" />
        </div>
      </div>

      {/* Quick Jump Command Search Button */}
      <button
        onClick={onOpenCommand}
        className="flex items-center justify-between px-3 py-2 rounded-[8px] bg-[#F8FAFC] dark:bg-[#111217] border border-[#E2E4E9] dark:border-[#23262F] hover:border-[#CBD5E1] dark:hover:border-[#353945] text-xs font-mono text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white transition-all mb-4 cursor-pointer"
        aria-label="Open Command Search"
      >
        <span className="flex items-center gap-2">
          <Search size={13} className="text-[#94A3B8]" />
          <span>Quick Jump</span>
        </span>
        <kbd className="px-1.5 py-0.5 rounded-[4px] bg-white dark:bg-[#1A1C23] border border-[#E2E8F0] dark:border-[#23262F] text-[10px] font-bold">
          ⌘K
        </kbd>
      </button>

      {/* Main Nav Items */}
      <ul className="flex flex-col gap-1.5 flex-1" role="list">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
          const active = location.pathname.startsWith(to);
          return (
            <li key={to}>
              <NavLink
                to={to}
                aria-label={label}
                aria-current={active ? 'page' : undefined}
                className={[
                  'flex items-center gap-3 px-3.5 py-2.5 rounded-[8px]',
                  'font-sans text-[13.5px] font-semibold transition-all duration-150',
                  active
                    ? 'bg-[#0F172A] text-white dark:bg-[#1A1C23] dark:text-white dark:border dark:border-[#23262F] shadow-xs'
                    : 'text-[#475569] dark:text-[#94A3B8] hover:bg-[#F1F5F9] dark:hover:bg-[#181A22] hover:text-[#0F172A] dark:hover:text-white',
                ].join(' ')}
              >
                <Icon
                  size={17}
                  strokeWidth={active ? 2.2 : 1.75}
                  className={active ? 'text-[#F59E0B]' : 'text-[#64748B] dark:text-[#94A3B8]'}
                />
                <span>{label}</span>
              </NavLink>
            </li>
          );
        })}
      </ul>

      {/* Footer User Profile & Quick Action */}
      <div className="pt-4 border-t border-[#E2E4E9] dark:border-[#23262F] flex flex-col gap-2">
        <NavLink
          to="/profile"
          className="flex items-center gap-3 p-2 rounded-[8px] hover:bg-[#F1F5F9] dark:hover:bg-[#181A22] transition-colors group"
          aria-label="View user profile"
        >
          <Avatar initials={profile.initials} name={profile.name} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="font-display text-xs font-bold text-[#0F172A] dark:text-white truncate group-hover:text-[#F59E0B] transition-colors">
              {profile.name}
            </p>
            <p className="font-mono text-[10px] text-[#94A3B8] truncate">{profile.role}</p>
          </div>
        </NavLink>
      </div>
    </nav>
  );
};
export default NavRail;
