import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { StickyBottomNav } from './components/StickyBottomNav';
import { Home } from './pages/Home';
import { Menu } from './pages/Menu';
import { OrderDashboard } from './pages/OrderDashboard';
import { OrderStatus } from './pages/OrderStatus';
import { Contact } from './pages/Contact';
import { QRSection } from './pages/QRSection';
import { Admin } from './pages/Admin';
import { SaarthiChat } from './components/SaarthiChat';
import { PushNotificationManager } from './components/PushNotificationManager';
import { SplashScreen } from './components/SplashScreen';
import { MenuItem, CartItem } from './types';
import { restaurantInfo } from './data/menu';
import { Settings, QrCode, LogIn, User as UserIcon } from 'lucide-react';
import { Button } from './components/Button';
import { signInWithPopup, GoogleAuthProvider, onAuthStateChanged, User } from 'firebase/auth';
import { auth, db } from './firebase';
import { collection, query, where, orderBy, limit, getDocs } from 'firebase/firestore';
import { Language, useTranslation } from './lib/i18n';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isQROpen, setIsQROpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [showSplash, setShowSplash] = useState(true);
  const [lastOrder, setLastOrder] = useState<any | null>(null);
  const [orderHistory, setOrderHistory] = useState<any[]>([]);
  const [language, setLanguage] = useState<Language>('en');
  const t = useTranslation(language);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      if (user) {
        // Fetch order history for user
        const q = query(
          collection(db, 'orders'),
          where('userId', '==', user.uid),
          orderBy('timestamp', 'desc')
        );
        getDocs(q).then(snapshot => {
          const history = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
          setOrderHistory(history);
          
          if (history.length > 0) {
            const latest = history[0];
            // Check if this order was dismissed by user
            const dismissedOrderId = localStorage.getItem('dismissedOrderId');
            if (dismissedOrderId !== latest.id) {
              setLastOrder(latest);
            }
          }
        });
      } else {
        setLastOrder(null);
        setOrderHistory([]);
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const handleGlobalAdd = (e: any) => {
      const { item, size } = e.detail;
      handleAddToCart(item, size);
    };
    window.addEventListener('add-to-cart', handleGlobalAdd);
    return () => window.removeEventListener('add-to-cart', handleGlobalAdd);
  }, []);

  const handleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const handleLogout = () => auth.signOut();

  // Handlers
  const handleAddToCart = (item: MenuItem, size: 'half' | 'full' | 'single', customizations?: any) => {
    setCart((prev) => {
      const existing = prev.find((i) => 
        i.id === item.id && 
        i.selectedSize === size && 
        JSON.stringify(i.customizations) === JSON.stringify(customizations)
      );
      if (existing) {
        return prev.map((i) =>
          i.id === item.id && i.selectedSize === size && JSON.stringify(i.customizations) === JSON.stringify(customizations)
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { ...item, quantity: 1, selectedSize: size, customizations }];
    });
  };

  const handleUpdateQuantity = (id: string, size: 'half' | 'full' | 'single', delta: number) => {
    setCart((prev) =>
      prev.map((i) => {
        if (i.id === id && i.selectedSize === size) {
          const newQty = Math.max(0, i.quantity + delta);
          return { ...i, quantity: newQty };
        }
        return i;
      }).filter(i => i.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string, size: 'half' | 'full' | 'single') => {
    setCart((prev) => prev.filter((i) => !(i.id === id && i.selectedSize === size)));
  };

  const handleCall = () => {
    window.location.href = `tel:${restaurantInfo.phone}`;
  };

  const handleOrderZomato = () => {
    window.open(restaurantInfo.zomatoLink, '_blank');
  };

  const handleOrderConfirmed = (orderData: any) => {
    setLastOrder(orderData);
    localStorage.removeItem('dismissedOrderId');
    setCart([]);
    setActiveTab('status');
  };

  const handleClearOrder = () => {
    if (lastOrder) {
      localStorage.setItem('dismissedOrderId', lastOrder.id);
      setLastOrder(null);
    }
  };

  const handleGetDirections = () => {
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(restaurantInfo.address)}`, '_blank');
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 selection:bg-red-100 selection:text-red-900">
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      
      {/* Top Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-40 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-red-200">
            S
          </div>
          <div>
            <h1 className="text-lg font-black text-gray-900 leading-none tracking-tighter">SAUGAT</h1>
            <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest">Food Hub</p>
          </div>
        </div>
        <div className="flex gap-2 items-center">
          <button
            onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
            className="px-3 py-1.5 bg-gray-100 rounded-full text-[10px] font-black text-gray-900 uppercase tracking-widest hover:bg-gray-200 transition-colors mr-1"
          >
            {language === 'en' ? 'हिन्दी' : 'English'}
          </button>
          {user ? (
            <Button size="icon" variant="ghost" onClick={handleLogout} title="Logout">
              <img src={user.photoURL || ''} alt="User" className="w-6 h-6 rounded-full" />
            </Button>
          ) : (
            <Button size="icon" variant="ghost" onClick={handleLogin} title="Login">
              <LogIn size={20} className="text-gray-500" />
            </Button>
          )}
          <Button size="icon" variant="ghost" onClick={() => setIsQROpen(!isQROpen)}>
            <QrCode size={20} className="text-gray-500" />
          </Button>
          <Button size="icon" variant="ghost" onClick={() => setIsAdminOpen(true)}>
            <Settings size={20} className="text-gray-500" />
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto relative min-h-[calc(100vh-140px)]">
        <PushNotificationManager />
        <AnimatePresence mode="wait">
          {isQROpen ? (
            <motion.div
              key="qr"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <QRSection />
              <div className="px-6 pb-24">
                <Button variant="ghost" className="w-full" onClick={() => setIsQROpen(false)}>
                  Back to App
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'home' && (
                <Home
                  onViewMenu={() => setActiveTab('menu')}
                  onOrderZomato={handleOrderZomato}
                  onCall={handleCall}
                  onGetDirections={handleGetDirections}
                  orderHistory={orderHistory}
                  language={language}
                />
              )}
              {activeTab === 'menu' && (
                <Menu onAddToCart={handleAddToCart} cart={cart} orderHistory={orderHistory} language={language} />
              )}
              {activeTab === 'order' && (
                <OrderDashboard
                  cart={cart}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemoveItem={handleRemoveItem}
                  onCall={handleCall}
                  onOrderZomato={handleOrderZomato}
                  onOrderConfirmed={handleOrderConfirmed}
                  orderHistory={orderHistory}
                  language={language}
                />
              )}
              {activeTab === 'status' && (
                <OrderStatus 
                  lastOrder={lastOrder} 
                  onReorder={() => setActiveTab('menu')} 
                  onClearOrder={handleClearOrder}
                />
              )}
              {activeTab === 'contact' && (
                <Contact onCall={handleCall} onGetDirections={handleGetDirections} />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Admin Panel */}
      {isAdminOpen && <Admin onClose={() => setIsAdminOpen(false)} user={user} />}

      {/* Saarthi AI Assistant */}
      <SaarthiChat language={language} />

      {/* Bottom Nav */}
      {!isQROpen && (
        <StickyBottomNav
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          cartCount={cartCount}
        />
      )}

      {/* Floating Call Button (Only on Home/Menu) */}
      {(activeTab === 'home' || activeTab === 'menu') && !isQROpen && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="fixed bottom-24 right-6 z-40"
        >
          <Button
            size="icon"
            className="w-14 h-14 rounded-full shadow-2xl shadow-red-500/40"
            onClick={handleCall}
          >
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
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l2.28-2.28a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </Button>
        </motion.div>
      )}
    </div>
  );
}
