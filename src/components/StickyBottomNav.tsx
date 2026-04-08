import React from 'react';
import { Home, Utensils, Phone, ShoppingBag, MapPin, QrCode, ClipboardCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

const NavItem = ({ icon, label, isActive, onClick }: NavItemProps) => (
  <button
    onClick={onClick}
    className={cn(
      'flex flex-col items-center justify-center w-full py-2 transition-all relative',
      isActive ? 'text-red-600' : 'text-gray-500'
    )}
  >
    {isActive && (
      <motion.div
        layoutId="activeNav"
        className="absolute top-0 w-12 h-1 bg-red-600 rounded-full"
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      />
    )}
    <div className={cn('p-1 rounded-lg transition-colors', isActive && 'bg-red-50')}>
      {React.cloneElement(icon as React.ReactElement, { size: 24 })}
    </div>
    <span className="text-[10px] font-bold mt-1 uppercase tracking-wider">{label}</span>
  </button>
);

interface StickyBottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
}

export const StickyBottomNav = ({ activeTab, setActiveTab, cartCount }: StickyBottomNavProps) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-50 pb-safe">
      <div className="flex justify-around items-center max-w-md mx-auto px-2">
        <NavItem
          icon={<Home />}
          label="Home"
          isActive={activeTab === 'home'}
          onClick={() => setActiveTab('home')}
        />
        <NavItem
          icon={<Utensils />}
          label="Menu"
          isActive={activeTab === 'menu'}
          onClick={() => setActiveTab('menu')}
        />
        <NavItem
          icon={
            <div className="relative">
              <ShoppingBag />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border-2 border-white">
                  {cartCount}
                </span>
              )}
            </div>
          }
          label="Order"
          isActive={activeTab === 'order'}
          onClick={() => setActiveTab('order')}
        />
        <NavItem
          icon={<ClipboardCheck />}
          label="Status"
          isActive={activeTab === 'status'}
          onClick={() => setActiveTab('status')}
        />
        <NavItem
          icon={<MapPin />}
          label="Visit"
          isActive={activeTab === 'contact'}
          onClick={() => setActiveTab('contact')}
        />
      </div>
    </nav>
  );
};
