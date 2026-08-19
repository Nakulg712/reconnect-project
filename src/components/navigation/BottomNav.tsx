import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Compass, CalendarDays, Users, GitMerge } from 'lucide-react';

const navItems = [
  { to: '/explore', label: 'Explore', icon: Compass },
  { to: '/my-events', label: 'Events', icon: CalendarDays },
  { to: '/discover', label: 'Discover', icon: Users },
  { to: '/connections', label: 'Connections', icon: GitMerge },
];

export const BottomNav: React.FC = () => {
  const location = useLocation();

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#F7F4EE] border-t border-[#DDD8CF]"
      aria-label="Mobile navigation"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <ul className="flex items-center" role="list">
        {navItems.map(({ to, label, icon: Icon }) => {
          const isActive = location.pathname.startsWith(to);
          return (
            <li key={to} className="flex-1">
              <NavLink
                to={to}
                aria-label={label}
                aria-current={isActive ? 'page' : undefined}
                className="flex flex-col items-center justify-center gap-1 py-3 w-full transition-colors"
              >
                <Icon
                  size={20}
                  strokeWidth={isActive ? 2 : 1.5}
                  className={isActive ? 'text-[#C86B4A]' : 'text-[#7A756D]'}
                />
                <span
                  className={`font-sans text-[10px] font-medium ${
                    isActive ? 'text-[#C86B4A]' : 'text-[#7A756D]'
                  }`}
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
