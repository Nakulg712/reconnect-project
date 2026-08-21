import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Compass, CalendarDays, Sparkles, Link2, User } from 'lucide-react';

const TABS = [
  { to: '/explore', label: 'Explore', icon: Compass },
  { to: '/my-events', label: 'Events', icon: CalendarDays },
  { to: '/discover', label: 'Discover', icon: Sparkles },
  { to: '/connections', label: 'Connect', icon: Link2 },
  { to: '/profile', label: 'Profile', icon: User },
];

export const BottomNav: React.FC = () => {
  const location = useLocation();

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 dark:bg-[#0B0B0E]/95 backdrop-blur-md border-t border-[#E2E4E9] dark:border-[#23262F] shadow-xl select-none transition-colors"
      aria-label="Mobile navigation"
      style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 6px)' }}
    >
      <ul className="flex items-stretch justify-around px-2" role="list">
        {TABS.map(({ to, label, icon: Icon }) => {
          const active = location.pathname.startsWith(to);
          return (
            <li key={to} className="flex-1">
              <NavLink
                to={to}
                aria-label={label}
                aria-current={active ? 'page' : undefined}
                className="flex flex-col items-center justify-center gap-1 py-2 w-full min-h-[52px] transition-colors"
              >
                <div className="relative">
                  <Icon
                    size={20}
                    strokeWidth={active ? 2.3 : 1.75}
                    className={active ? 'text-[#0F172A] dark:text-[#F8FAFC]' : 'text-[#94A3B8] dark:text-[#64748B]'}
                  />
                  {active && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#F59E0B]" />
                  )}
                </div>
                <span
                  className={[
                    'font-mono text-[10px] tracking-tight leading-none',
                    active ? 'text-[#0F172A] dark:text-[#F8FAFC] font-bold' : 'text-[#94A3B8] dark:text-[#64748B]',
                  ].join(' ')}
                >
                  {label}
                </span>
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
