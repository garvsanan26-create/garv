import React, { useState, useMemo } from 'react';
import { Search, Plus, Minus, ShoppingBag, Info, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../components/Button';
import { Card, Badge } from '../components/Card';
import { menuData, categories } from '../data/menu';
import { MenuItem, CartItem } from '../types';
import { cn } from '../lib/utils';
import { getRecommendations } from '../lib/recommendations';
import { Language, useTranslation } from '../lib/i18n';

interface MenuProps {
  onAddToCart: (item: MenuItem, size: 'half' | 'full' | 'single', customizations?: any) => void;
  cart: CartItem[];
  orderHistory?: any[];
  language: Language;
}

export const Menu = ({ onAddToCart, cart, orderHistory = [], language }: MenuProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [selectedSize, setSelectedSize] = useState<'half' | 'full' | 'single'>('single');
  const [spiceLevel, setSpiceLevel] = useState<'Mild' | 'Medium' | 'Hot'>('Medium');
  const [preferences, setPreferences] = useState<string[]>([]);
  const [comboSelections, setComboSelections] = useState<Record<string, string[]>>({});

  const t = useTranslation(language);
  const recommendations = useMemo(() => getRecommendations(cart, orderHistory), [cart, orderHistory]);

  const filteredMenu = useMemo(() => {
    return menuData.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const getCartQuantity = (itemId: string) => {
    return cart
      .filter((item) => item.id === itemId)
      .reduce((total, item) => total + item.quantity, 0);
  };

  const handleItemClick = (item: MenuItem, size: 'half' | 'full' | 'single') => {
    if (item.customizable || item.isCombo) {
      setSelectedItem(item);
      setSelectedSize(size);
      setSpiceLevel('Medium');
      setPreferences([]);
      setComboSelections({});
    } else {
      onAddToCart(item, size);
    }
  };

  const handleConfirmAdd = () => {
    if (selectedItem) {
      onAddToCart(selectedItem, selectedSize, {
        spiceLevel,
        preferences,
        comboSelections
      });
      setSelectedItem(null);
    }
  };

  const togglePreference = (pref: string) => {
    setPreferences(prev => 
      prev.includes(pref) ? prev.filter(p => p !== pref) : [...prev, pref]
    );
  };

  const toggleComboOption = (title: string, option: string, limit: number) => {
    setComboSelections(prev => {
      const current = prev[title] || [];
      if (current.includes(option)) {
        return { ...prev, [title]: current.filter(o => o !== option) };
      }
      if (current.length < limit) {
        return { ...prev, [title]: [...current, option] };
      }
      return prev;
    });
  };

  return (
    <div className="flex flex-col gap-6 pb-24">
      {/* Header & Search */}
      <section className="px-6 pt-6 sticky top-0 bg-white/80 backdrop-blur-md z-30 pb-4 border-b border-gray-100">
        <h1 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">{t('our_menu')}</h1>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder={t('search_placeholder')}
            className="w-full pl-12 pr-4 py-3 bg-gray-100 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-red-600/20 transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </section>

      {/* Recommendations */}
      {recommendations.length > 0 && !searchQuery && activeCategory === 'All' && (
        <section className="px-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-black text-gray-900 flex items-center gap-2">
              <Sparkles className="text-amber-500" size={20} />
              {t('for_you')}
            </h2>
            <Badge variant="accent" className="text-[10px]">{t('ai_pick')}</Badge>
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
            {recommendations.map(({ item, reason, type }) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex-shrink-0 w-64"
              >
                <Card className="p-3 border-2 border-amber-100 bg-gradient-to-br from-white to-amber-50/30">
                  <div className="flex gap-3">
                    <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-black text-gray-900 truncate">{item.name}</h4>
                      <p className="text-[10px] font-bold text-amber-600 mb-2">{reason}</p>
                      <div className="flex gap-1">
                        {item.price !== undefined ? (
                          <Button size="sm" className="h-7 text-[10px] px-2" onClick={() => handleItemClick(item, 'single')}>
                            ₹{item.price} +
                          </Button>
                        ) : (
                          <Button size="sm" className="h-7 text-[10px] px-2" onClick={() => handleItemClick(item, 'half')}>
                            {t('half')} ₹{item.halfPrice} +
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Categories */}
      <section className="px-6">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          <button
            onClick={() => setActiveCategory('All')}
            className={cn(
              'px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all',
              activeCategory === 'All' ? 'bg-red-600 text-white shadow-md' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
            )}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                'px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all',
                activeCategory === cat ? 'bg-red-600 text-white shadow-md' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Menu Items */}
      <section className="px-6 grid gap-4">
        <AnimatePresence mode="popLayout">
          {filteredMenu.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <Card className="p-4 flex gap-4 items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <div className={cn('w-3 h-3 border-2 rounded-sm flex items-center justify-center', item.isVeg ? 'border-green-600' : 'border-red-600')}>
                      <div className={cn('w-1.5 h-1.5 rounded-full', item.isVeg ? 'bg-green-600' : 'bg-red-600')} />
                    </div>
                    {item.isBestseller && <Badge variant="bestseller">{t('bestseller')}</Badge>}
                    {recommendations.some(r => r.item.id === item.id) && (
                      <Badge variant="accent" className="bg-amber-100 text-amber-700 border-amber-200">{t('recommended')}</Badge>
                    )}
                  </div>
                  <h3 className="text-base font-black text-gray-900 mb-1">{item.name}</h3>
                  <p className="text-xs text-gray-500 mb-3 font-medium">{item.category}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {item.price !== undefined ? (
                      <Button size="sm" variant="outline" onClick={() => handleItemClick(item, 'single')}>
                        ₹{item.price} • {t('add')}
                      </Button>
                    ) : (
                      <>
                        {item.halfPrice && (
                          <Button size="sm" variant="outline" onClick={() => handleItemClick(item, 'half')}>
                            {t('half')} ₹{item.halfPrice} +
                          </Button>
                        )}
                        {item.fullPrice && (
                          <Button size="sm" variant="outline" onClick={() => handleItemClick(item, 'full')}>
                            {t('full')} ₹{item.fullPrice} +
                          </Button>
                        )}
                      </>
                    )}
                  </div>
                </div>
                
                <div className="relative w-24 h-24 rounded-2xl overflow-hidden bg-gray-100 flex-shrink-0">
                  <img
                    src={item.image || `https://picsum.photos/seed/${item.name}/200/200`}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {getCartQuantity(item.id) > 0 && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <span className="text-white font-black text-xl">{getCartQuantity(item.id)}</span>
                    </div>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {filteredMenu.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 font-medium">No items found matching your search.</p>
          </div>
        )}
      </section>

      {/* Customization Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center p-0 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="relative w-full max-w-md bg-white rounded-t-[32px] sm:rounded-[32px] overflow-hidden shadow-2xl"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-xl font-black text-gray-900">{selectedItem.isCombo ? t('build_combo') : t('customize')}</h3>
                    <p className="text-xs font-bold text-red-600 uppercase tracking-widest">{selectedItem.name}</p>
                  </div>
                  <button onClick={() => setSelectedItem(null)} className="p-2 bg-gray-100 rounded-full">
                    <Minus size={20} />
                  </button>
                </div>

                <div className="space-y-6 max-h-[60vh] overflow-y-auto no-scrollbar pb-6">
                  {selectedItem.isCombo ? (
                    selectedItem.comboOptions?.map((group) => (
                      <div key={group.title} className="space-y-3">
                        <div className="flex justify-between items-center">
                          <h4 className="text-sm font-black text-gray-900 uppercase tracking-tight">{group.title}</h4>
                          <span className="text-[10px] font-bold text-gray-400 uppercase">Select {group.limit}</span>
                        </div>
                        <div className="grid grid-cols-1 gap-2">
                          {group.options.map((opt) => (
                            <button
                              key={opt}
                              onClick={() => toggleComboOption(group.title, opt, group.limit)}
                              className={cn(
                                "flex items-center justify-between p-4 rounded-2xl border-2 transition-all text-left",
                                comboSelections[group.title]?.includes(opt)
                                  ? "border-red-600 bg-red-50 text-red-600"
                                  : "border-gray-100 hover:border-gray-200"
                              )}
                            >
                              <span className="text-sm font-bold">{opt}</span>
                              {comboSelections[group.title]?.includes(opt) && <Plus size={16} />}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))
                  ) : (
                    <>
                      <div className="space-y-3">
                        <h4 className="text-sm font-black text-gray-900 uppercase tracking-tight">{t('spice_level')}</h4>
                        <div className="grid grid-cols-3 gap-2">
                          {(['Mild', 'Medium', 'Hot'] as const).map((level) => (
                            <button
                              key={level}
                              onClick={() => setSpiceLevel(level)}
                              className={cn(
                                "py-3 rounded-2xl border-2 font-bold text-xs transition-all",
                                spiceLevel === level 
                                  ? "border-red-600 bg-red-50 text-red-600" 
                                  : "border-gray-100 text-gray-500"
                              )}
                            >
                              {t(level.toLowerCase() as any)}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-sm font-black text-gray-900 uppercase tracking-tight">{t('preferences')}</h4>
                        <div className="grid grid-cols-1 gap-2">
                          {['Less Oil', 'No Onion/Garlic', 'Extra Spicy'].map((pref) => (
                            <button
                              key={pref}
                              onClick={() => togglePreference(pref)}
                              className={cn(
                                "flex items-center justify-between p-4 rounded-2xl border-2 transition-all text-left",
                                preferences.includes(pref)
                                  ? "border-red-600 bg-red-50 text-red-600"
                                  : "border-gray-100 hover:border-gray-200"
                              )}
                            >
                              <span className="text-sm font-bold">{t(pref.toLowerCase().replace(/ /g, '_') as any)}</span>
                              {preferences.includes(pref) && <Plus size={16} />}
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <Button className="w-full h-14 text-base mt-4" onClick={handleConfirmAdd}>
                  {t('add')} to {t('cart')} • ₹{selectedItem.price || (selectedSize === 'half' ? selectedItem.halfPrice : selectedItem.fullPrice)}
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
