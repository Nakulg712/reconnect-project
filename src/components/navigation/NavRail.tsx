import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Compass, CalendarDays, Users, GitMerge, User } from 'lucide-react';
import { Avatar } from '../common/Avatar';

const navItems = [
  { to: '/explore', label: 'Explore', icon: Compass },
  { to: '/my-events', label: 'My Events', icon: CalendarDays },
  { to: '/discover', label: 'Discover', icon: Users },
  { to: '/connections', label: 'Connections', icon: GitMerge },
];

export const NavRail: React.FC = () => {
  const location = useLocation();

  return (
    <nav
      className="hidden md:flex flex-col w-[200px] min-h-screen bg-[#F7F4EE] border-r border-[#DDD8CF] py-6 px-4 fixed left-0 top-0 z-30"
      aria-label="Main navigation"
    >
      {/* Logo */}
      <div className="mb-8 px-2">
        <span className="font-serif text-xl text-[#242321] tracking-tight">reconnect</span>
      </div>

      {/* Nav items */}
      <ul className="flex flex-col gap-1 flex-1" role="list">
        {navItems.map(({ to, label, icon: Icon }) => {
          const isActive = location.pathname.startsWith(to);
          return (
            <li key={to}>
              <NavLink
                to={to}
                aria-label={label}
                aria-current={isActive ? 'page' : undefined}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg
                  font-sans text-sm font-medium transition-colors duration-150
                  ${isActive
                    ? 'bg-[#EFE9DE] text-[#242321]'
                    : 'text-[#7A756D] hover:bg-[#EFE9DE] hover:text-[#242321]'
                  }
                `}
              >
                <Icon
                  size={18}
                  strokeWidth={isActive ? 2 : 1.5}
                  className={isActive ? 'text-[#C86B4A]' : ''}
                />
                {label}
              </NavLink>
            </li>
          );
        })}
      </ul>

      {/* Profile */}
      <NavLink
        to="/profile"
        className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[#EFE9DE] transition-colors group"
        aria-label="Your profile"
      >
        <Avatar initials="YO" color="#C86B4A" size="sm" />
        <div className="min-w-0">
          <p className="font-sans text-sm font-medium text-[#242321] truncate">Your Profile</p>
          <p className="font-sans text-xs text-[#7A756D] truncate">Product Engineer</p>
        </div>
        <User size={14} className="text-[#7A756D] ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
      </NavLink>
    </nav>
  );
};
