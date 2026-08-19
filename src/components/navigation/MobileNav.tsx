import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Compass, CalendarDays, Users, Link2, User } from 'lucide-react';
import { cn } from '../../lib/utils';

const navItems = [
  { to: '/explore', icon: Compass, label: 'Explore' },
  { to: '/my-events', icon: CalendarDays, label: 'My Events' },
  { to: '/discover', icon: Users, label: 'Discover' },
  { to: '/connections', icon: Link2, label: 'Connect' },
  { to: '/profile', icon: User, label: 'Profile' },
];

export function MobileNav() {
  const location = useLocation();

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#F7F4EE] border-t border-[#E8E3DA] safe-area-pb"
      aria-label="Mobile navigation"
    >
      <div className="flex items-stretch">
        {navItems.map(({ to, icon: Icon, label }) => {
          const isActive = location.pathname.startsWith(to);
          return (
            <NavLink
              key={to}
              to={to}
              className="flex-1 flex flex-col items-center justify-center gap-1 py-2.5 px-1"
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon
                size={20}
                className={cn(
                  'transition-colors duration-150',
                  isActive ? 'text-[#C86B4A]' : 'text-[#879B7A]'
                )}
              />
              <span
                className={cn(
                  'text-[10px] font-sans font-medium transition-colors duration-150',
                  isActive ? 'text-[#C86B4A]' : 'text-[#879B7A]'
                )}
              >
                {label}
              </span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
