import React, { useMemo } from 'react';
import { Phone, ShoppingBag, MapPin, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from '../components/Button';
import { restaurantInfo } from '../data/menu';

import { Language, useTranslation } from '../lib/i18n';

interface HomeProps {
  onViewMenu: () => void;
  onOrderZomato: () => void;
  onCall: () => void;
  onGetDirections: () => void;
  orderHistory?: any[];
  language: Language;
}

export const Home = ({ onViewMenu, onOrderZomato, onCall, onGetDirections, orderHistory = [], language }: HomeProps) => {
  const t = useTranslation(language);
  const favoriteItem = useMemo(() => {
    if (orderHistory.length === 0) return null;
    const itemCounts: Record<string, { count: number; name: string }> = {};
    orderHistory.forEach(order => {
      order.items?.forEach((item: any) => {
        if (!itemCounts[item.id]) itemCounts[item.id] = { count: 0, name: item.name };
        itemCounts[item.id].count += item.quantity;
      });
    });
    const sorted = Object.entries(itemCounts).sort((a, b) => b[1].count - a[1].count);
    return sorted.length > 0 ? sorted[0][1] : null;
  }, [orderHistory]);

  return (
    <div className="flex flex-col gap-6 pb-24">
      {/* Hero Section */}
      <section className="relative h-[450px] w-full overflow-hidden rounded-b-[40px] shadow-2xl">
        <img
          src="https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=1200&q=80"
          alt="Saugat Food Hub Front"
          className="h-full w-full object-cover brightness-75"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="absolute bottom-10 left-0 right-0 px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {favoriteItem && (
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/20 backdrop-blur-md border border-amber-500/30 rounded-full mb-4">
                <span className="text-[10px] font-black text-amber-400 uppercase tracking-widest">{t('welcome')}</span>
              </div>
            )}
            <h1 className="text-4xl font-black text-white mb-2 tracking-tight">
              SAUGAT <span className="text-amber-400">FOOD HUB</span>
            </h1>
            <p className="text-gray-200 text-sm font-medium mb-8 tracking-wide uppercase">
              {favoriteItem ? `Craving your favorite ${favoriteItem.name}?` : restaurantInfo.subtitle}
            </p>
            <div className="flex flex-col gap-3 max-w-xs mx-auto">
              <Button size="lg" className="w-full text-base" onClick={onViewMenu}>
                {favoriteItem ? 'Order Again' : t('our_menu')}
              </Button>
              <Button size="lg" variant="accent" className="w-full text-base" onClick={onOrderZomato}>
                Order on Zomato
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="px-6 grid grid-cols-2 gap-4">
        <Button variant="outline" className="flex flex-col gap-2 h-24 rounded-3xl" onClick={onCall}>
          <Phone className="text-red-600" />
          <span className="text-xs font-bold uppercase">Call to Order</span>
        </Button>
        <Button variant="outline" className="flex flex-col gap-2 h-24 rounded-3xl" onClick={onGetDirections}>
          <MapPin className="text-red-600" />
          <span className="text-xs font-bold uppercase">Directions</span>
        </Button>
      </section>

      {/* About / Info */}
      <section className="px-6">
        <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm">
          <h2 className="text-xl font-black text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-red-600 rounded-full" />
            VISIT US
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed mb-6 font-medium">
            {restaurantInfo.address}
          </p>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Phone</span>
              <span className="text-sm font-black text-gray-900">{restaurantInfo.phone}</span>
            </div>
            <Button size="sm" variant="ghost" onClick={onCall}>
              <Phone size={18} className="text-red-600" />
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="px-6">
        <h2 className="text-xl font-black text-gray-900 mb-4 flex items-center gap-2">
          <span className="w-1.5 h-6 bg-amber-500 rounded-full" />
          POPULAR NOW
        </h2>
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
          {['Momos', 'Tandoori', 'Rolls', 'Chinese'].map((cat) => (
            <div
              key={cat}
              className="flex-shrink-0 w-32 h-40 bg-white rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center justify-center gap-3 p-4 cursor-pointer hover:bg-red-50 transition-colors"
              onClick={onViewMenu}
            >
              <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center">
                <Utensils className="text-red-600" />
              </div>
              <span className="text-xs font-black text-gray-800 uppercase tracking-wider">{cat}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const Utensils = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
    <path d="M7 2v20" />
    <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
  </svg>
);
