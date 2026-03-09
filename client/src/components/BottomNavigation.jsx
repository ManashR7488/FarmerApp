import React from 'react';
import { Home, Users, ShoppingBag, Briefcase, User } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const BottomNavigation = () => {
  const navItems = [
    { id: 'community', icon: Users, label: 'Community', path: '/home/community' },
    { id: 'marketplace', icon: ShoppingBag, label: 'Market', path: '/home/marketplace' },
    { id: 'home', icon: Home, label: 'Home', path: '/home', end: true },
    { id: 'consultant', icon: Briefcase, label: 'Experts', path: '/home/consultant' },
    { id: 'profile', icon: User, label: 'Profile', path: '/home/profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 w-full z-50 flex justify-center pb-4 pt-2 bg-gradient-to-t from-white to-transparent pointer-events-none">
        <div className="bg-white/90 backdrop-blur-xl border border-gray-200 shadow-xl rounded-full px-4 py-2 flex items-center gap-1 pointer-events-auto mb-2 mx-4 max-w-md w-full justify-between">
      {navItems.map((item) => (
        <NavLink
          key={item.id}
          to={item.path}
          end={item.end}
          className={({ isActive }) =>
            `relative flex flex-col items-center justify-center p-2 rounded-full transition-all duration-300 ${
              isActive ? 'text-farmer-green' : 'text-gray-400 hover:text-gray-600'
            }`
          }
        >
          {({ isActive }) => (
            <>
              {isActive && (
                <motion.div
                  layoutId="nav-bg"
                  className="absolute inset-0 bg-farmer-green/10 rounded-full"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium mt-0.5">{item.label}</span>
            </>
          )}
        </NavLink>
      ))}
      </div>
    </div>
  );
};

export default BottomNavigation;
