import React, { useState, useEffect } from 'react';
import { Settings, LogOut, Save, Plus, Trash2, X, Ticket, Check } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { menuData, restaurantInfo } from '../data/menu';
import { MenuItem, Coupon } from '../types';
import { Badge } from '../components/Card';
import { db, auth } from '../firebase';
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc, onSnapshot, query, orderBy } from 'firebase/firestore';
import { cn } from '../lib/utils';
import { signInWithPopup, GoogleAuthProvider, User } from 'firebase/auth';
import { motion, AnimatePresence } from 'motion/react';
import { Printer } from 'lucide-react';

interface AdminProps {
  onClose: () => void;
  user: User | null;
}

export const Admin = ({ onClose, user }: AdminProps) => {
  const [localMenu, setLocalMenu] = useState<MenuItem[]>(menuData);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [newCouponCode, setNewCouponCode] = useState('');
  const [selectedProductIds, setSelectedProductIds] = useState<string[]>([]);
  const [isAddingCoupon, setIsAddingCoupon] = useState(false);
  const [orders, setOrders] = useState<any[]>([]);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [pendingOrders, setPendingOrders] = useState<any[]>([]);
  const [acceptedOrders, setAcceptedOrders] = useState<any[]>([]);
  const [orderToPrint, setOrderToPrint] = useState<any | null>(null);

  const ADMIN_EMAILS = ["saugatfastfood2025@gmail.com", "Haribasnet2012@gmail.com"];

  useEffect(() => {
    if (user && ADMIN_EMAILS.includes(user.email || "")) {
      setIsAdminAuthenticated(true);
    } else {
      setIsAdminAuthenticated(false);
    }
  }, [user]);

  useEffect(() => {
    if (isLoggedIn && isAdminAuthenticated) {
      fetchCoupons();
      
      // Real-time listener for orders
      const q = query(collection(db, 'orders'), orderBy('timestamp', 'desc'));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const allOrders = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setOrders(allOrders);
        setPendingOrders(allOrders.filter((o: any) => o.status === 'pending'));
        setAcceptedOrders(allOrders.filter((o: any) => o.status === 'accepted'));
      }, (error) => {
        console.error("Error listening to orders:", error);
        setFetchError("Failed to sync orders in real-time.");
      });

      return () => unsubscribe();
    }
  }, [isLoggedIn, isAdminAuthenticated]);

  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const fetchCoupons = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'coupons'));
      const fetchedCoupons = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Coupon));
      setCoupons(fetchedCoupons);
    } catch (error) {
      console.error("Error fetching coupons: ", error);
    }
  };

  const handleAddCoupon = async () => {
    if (!newCouponCode) return;
    
    const newCoupon: Omit<Coupon, 'id'> = {
      code: newCouponCode,
      discountPercent: 20,
      applicableProductIds: selectedProductIds,
      isActive: true
    };

    try {
      if (selectedProductIds.length === 0) {
        alert('Please select at least one product for this coupon');
        return;
      }
      await addDoc(collection(db, 'coupons'), newCoupon);
      setNewCouponCode('');
      setSelectedProductIds([]);
      setIsAddingCoupon(false);
      fetchCoupons();
    } catch (error) {
      console.error("Error adding coupon: ", error);
    }
  };

  const handleDeleteCoupon = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'coupons', id));
      fetchCoupons();
    } catch (error) {
      console.error("Error deleting coupon: ", error);
    }
  };

  const toggleProductSelection = (productId: string) => {
    setSelectedProductIds(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const fetchOrders = async () => {
    try {
      setFetchError(null);
      const querySnapshot = await getDocs(collection(db, 'orders'));
      const fetchedOrders = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setOrders(fetchedOrders);
    } catch (error: any) {
      console.error("Error fetching orders:", error);
      if (error.code === 'permission-denied') {
        setFetchError("Permission Denied: Ensure you are logged in with the correct Admin Google Account.");
      } else {
        setFetchError("Failed to load orders. Please try again.");
      }
    }
  };

  const calculateStats = () => {
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const thisMonth = now.toISOString().slice(0, 7);
    const thisYear = now.toISOString().slice(0, 4);

    const acceptedOrders = orders.filter(o => o.status === 'accepted');

    const daily = acceptedOrders.filter(o => o.timestamp && o.timestamp.startsWith(today));
    const monthly = acceptedOrders.filter(o => o.timestamp && o.timestamp.startsWith(thisMonth));
    const yearly = acceptedOrders.filter(o => o.timestamp && o.timestamp.startsWith(thisYear));

    return {
      daily: { count: daily.length, total: daily.reduce((s, o) => s + o.total, 0) },
      monthly: { count: monthly.length, total: monthly.reduce((s, o) => s + o.total, 0) },
      yearly: { count: yearly.length, total: yearly.reduce((s, o) => s + o.total, 0) }
    };
  };

  useEffect(() => {
    const handleAfterPrint = () => {
      setOrderToPrint(null);
    };
    window.addEventListener('afterprint', handleAfterPrint);
    return () => window.removeEventListener('afterprint', handleAfterPrint);
  }, []);

  const handleUpdateOrderStatus = async (orderId: string, status: 'accepted' | 'rejected' | 'preparing' | 'ready' | 'delivered') => {
    try {
      await updateDoc(doc(db, 'orders', orderId), { status });
    } catch (error) {
      console.error(`Error updating order status to ${status}:`, error);
    }
  };

  const handlePrintInvoice = (order: any) => {
    setOrderToPrint(order);
    // Give more time for the DOM to update before printing
    setTimeout(() => {
      window.print();
      // We rely on afterprint listener to clear the state
      // but as a fallback for browsers that don't support it well:
      setTimeout(() => setOrderToPrint(null), 1000);
    }, 500);
  };

  const stats = calculateStats();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'Hari@saugat') { // Simple mock login
      setIsLoggedIn(true);
    } else {
      alert('Invalid password');
    }
  };

  const updatePrice = (id: string, type: 'half' | 'full' | 'single', value: string) => {
    const numValue = parseInt(value) || 0;
    setLocalMenu(prev => prev.map(item => {
      if (item.id === id) {
        if (type === 'half') return { ...item, halfPrice: numValue };
        if (type === 'full') return { ...item, fullPrice: numValue };
        if (type === 'single') return { ...item, price: numValue };
      }
      return item;
    }));
  };

  if (!isLoggedIn || !isAdminAuthenticated) {
    return (
      <div className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-6">
        <Card className="w-full max-w-sm p-8 flex flex-col gap-6">
          <div className="text-center">
            <h2 className="text-2xl font-black text-gray-900 mb-2">OWNER LOGIN</h2>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Saugat Food Hub Admin</p>
          </div>
          
          {!isAdminAuthenticated ? (
            <div className="flex flex-col gap-4">
              <div className="p-4 bg-red-50 rounded-xl border border-red-100">
                <p className="text-xs text-red-600 font-bold text-center">
                  Please sign in with your Admin Google Account to access data.
                </p>
              </div>
              <Button onClick={handleGoogleLogin} className="w-full gap-2">
                <img src="https://www.google.com/favicon.ico" className="w-4 h-4" alt="Google" />
                Sign in with Google
              </Button>
              <Button variant="ghost" className="w-full" onClick={onClose}>Cancel</Button>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="flex flex-col gap-4">
              <div className="p-4 bg-green-50 rounded-xl border border-green-100 mb-2">
                <p className="text-xs text-green-600 font-bold text-center">
                  Google Authenticated: {user?.email}
                </p>
              </div>
              <input
                type="password"
                placeholder="Enter Admin Password"
                className="w-full px-4 py-3 bg-gray-100 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-red-600/20"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
              />
              <Button type="submit" className="w-full">Login to Dashboard</Button>
              <Button variant="ghost" className="w-full" onClick={onClose}>Cancel</Button>
            </form>
          )}
        </Card>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-white z-[100] overflow-y-auto pb-24 print:static print:overflow-visible print:p-0 print:pb-0 print:bg-white">
      {/* Printable Invoice Area */}
      {orderToPrint && (
        <div className="hidden print:block p-8 max-w-sm mx-auto text-gray-900 font-mono">
          <div className="text-center mb-8 border-b-2 border-dashed border-gray-300 pb-6">
            <h1 className="text-2xl font-black uppercase tracking-tighter italic">
              SAUGAT <span className="text-red-600">FOOD HUB</span>
            </h1>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">
              Indian • Chinese • Tandoori
            </p>
            <p className="text-[10px] font-medium mt-2">{restaurantInfo.address}</p>
            <p className="text-[10px] font-medium">Phone: {restaurantInfo.phone}</p>
          </div>

          <div className="space-y-2 mb-6 text-xs">
            <div className="flex justify-between">
              <span className="font-bold uppercase">Order ID:</span>
              <span>#{orderToPrint.id.slice(-8).toUpperCase()}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-bold uppercase">Customer ID:</span>
              <span>{orderToPrint.userId?.slice(0, 8) || 'GUEST'}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-bold uppercase">Date:</span>
              <span>{new Date(orderToPrint.timestamp).toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-bold uppercase">Payment:</span>
              <span className="uppercase">{orderToPrint.paymentMethod}</span>
            </div>
          </div>

          <div className="border-t border-b border-dashed border-gray-300 py-4 mb-6">
            <div className="flex justify-between text-[10px] font-black uppercase mb-2">
              <span>Item</span>
              <span>Total</span>
            </div>
            <div className="space-y-1">
              {orderToPrint.items.map((item: any, idx: number) => (
                <div key={idx} className="flex justify-between text-[10px]">
                  <span>{item.quantity}x {item.name} ({item.size})</span>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-1 mb-8">
            <div className="flex justify-between text-xs">
              <span className="font-bold uppercase">Subtotal:</span>
              <span>₹{orderToPrint.subtotal}</span>
            </div>
            {orderToPrint.discount > 0 && (
              <div className="flex justify-between text-xs text-green-600">
                <span className="font-bold uppercase">Discount:</span>
                <span>-₹{orderToPrint.discount}</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-black border-t-2 border-gray-900 pt-2 mt-2">
              <span className="uppercase">Total:</span>
              <span>₹{orderToPrint.total}</span>
            </div>
          </div>

          <div className="text-center border-t-2 border-dashed border-gray-300 pt-6">
            <p className="text-xs font-black uppercase italic">Thank you for ordering from</p>
            <p className="text-sm font-black uppercase text-red-600">Saugat Food Hub</p>
            <p className="text-[8px] font-medium text-gray-400 mt-4 uppercase tracking-widest">Visit us again!</p>
          </div>
        </div>
      )}

      <div className="max-w-md mx-auto p-6 pb-32 print:hidden">
        <header className="sticky top-0 bg-white border-b border-gray-100 p-6 flex items-center justify-between z-10">
        <div>
          <h1 className="text-xl font-black text-gray-900 tracking-tight">ADMIN PANEL</h1>
          <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest">Update Menu & Prices</p>
        </div>
        <div className="flex gap-2">
          <Button size="icon" variant="ghost" onClick={() => setIsLoggedIn(false)}>
            <LogOut size={20} />
          </Button>
          <Button size="icon" variant="ghost" onClick={onClose}>
            <X size={20} />
          </Button>
        </div>
      </header>

      <div className="p-6 space-y-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 bg-gray-50 rounded-2xl">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Items</span>
            <p className="text-2xl font-black text-gray-900">{localMenu.length}</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-2xl">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Categories</span>
            <p className="text-2xl font-black text-gray-900">{Array.from(new Set(localMenu.map(i => i.category))).length}</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-2xl">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Coupons</span>
            <p className="text-2xl font-black text-gray-900">{coupons.length}</p>
          </div>
        </div>

        {/* Order Analytics */}
        <div className="space-y-4">
          <h2 className="text-lg font-black text-gray-900 uppercase tracking-tight flex items-center gap-2">
            <span className="w-1.5 h-6 bg-green-600 rounded-full" />
            Order Analytics
          </h2>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest -mt-2 ml-3.5">Only Accepted Orders</p>
          {fetchError ? (
            <div className="p-4 bg-red-50 border border-red-100 rounded-2xl">
              <p className="text-xs text-red-600 font-bold text-center">{fetchError}</p>
              <Button variant="ghost" size="sm" className="w-full mt-2" onClick={fetchOrders}>Retry</Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              <Card className="p-6 bg-gray-900 text-white">
                <div className="grid grid-cols-3 gap-4 text-center divide-x divide-gray-800">
                  <div>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Today</p>
                    <p className="text-xl font-black">₹{stats.daily.total}</p>
                    <p className="text-[10px] text-gray-500 font-bold">{stats.daily.count} Orders</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Monthly</p>
                    <p className="text-xl font-black">₹{stats.monthly.total}</p>
                    <p className="text-[10px] text-gray-500 font-bold">{stats.monthly.count} Orders</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Yearly</p>
                    <p className="text-xl font-black">₹{stats.yearly.total}</p>
                    <p className="text-[10px] text-gray-500 font-bold">{stats.yearly.count} Orders</p>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>

        {/* Pending Orders Section */}
        <div className="space-y-4">
          <h2 className="text-lg font-black text-gray-900 uppercase tracking-tight flex items-center gap-2">
            <span className="w-1.5 h-6 bg-red-600 rounded-full animate-pulse" />
            New Orders ({pendingOrders.length})
          </h2>
          
          <div className="grid gap-4">
            <AnimatePresence mode="popLayout">
              {pendingOrders.length === 0 ? (
                <p className="text-xs text-gray-400 font-bold text-center py-8 border-2 border-dashed border-gray-100 rounded-2xl">
                  No new orders at the moment
                </p>
              ) : (
                pendingOrders.map((order) => (
                  <motion.div
                    key={order.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                  >
                    <Card className="p-4 border-l-4 border-l-red-600">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                            Order #{order.id.slice(-4)} • {new Date(order.timestamp).toLocaleTimeString()}
                          </p>
                          <p className="text-sm font-black text-gray-900 mt-1">₹{order.total}</p>
                        </div>
                        <Badge variant="accent" className="text-[8px]">{order.paymentMethod?.toUpperCase() || 'CASH'}</Badge>
                      </div>
                      
                      <div className="space-y-1 mb-4">
                        {order.items.map((item: any, idx: number) => (
                          <p key={idx} className="text-xs font-medium text-gray-600">
                            {item.quantity}x {item.name} ({item.size})
                          </p>
                        ))}
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <Button 
                          size="sm" 
                          className="bg-green-600 hover:bg-green-700 text-white"
                          onClick={() => handleUpdateOrderStatus(order.id, 'accepted')}
                        >
                          Accept
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="text-red-600 border-red-100 hover:bg-red-50"
                          onClick={() => handleUpdateOrderStatus(order.id, 'rejected')}
                        >
                          Reject
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Accepted Orders Section */}
        <div className="space-y-4">
          <h2 className="text-lg font-black text-gray-900 uppercase tracking-tight flex items-center gap-2">
            <span className="w-1.5 h-6 bg-green-600 rounded-full" />
            Accepted Orders ({acceptedOrders.length})
          </h2>
          
          <div className="grid gap-4">
            <AnimatePresence mode="popLayout">
              {acceptedOrders.length === 0 ? (
                <p className="text-xs text-gray-400 font-bold text-center py-8 border-2 border-dashed border-gray-100 rounded-2xl">
                  No accepted orders yet
                </p>
              ) : (
                acceptedOrders.map((order) => (
                  <motion.div
                    key={order.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                  >
                    <Card className="p-4 border-l-4 border-l-green-600">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                            Order #{order.id.slice(-4)} • {new Date(order.timestamp).toLocaleTimeString()}
                          </p>
                          <p className="text-sm font-black text-gray-900 mt-1">₹{order.total}</p>
                        </div>
                        <Badge variant="accent" className="text-[8px] uppercase">{order.status}</Badge>
                      </div>
                      
                      <div className="space-y-1 mb-4">
                        {order.items.map((item: any, idx: number) => (
                          <p key={idx} className="text-xs font-medium text-gray-600">
                            {item.quantity}x {item.name} ({item.size})
                          </p>
                        ))}
                      </div>

                      <div className="grid grid-cols-3 gap-2 mb-3">
                        <Button 
                          size="sm" 
                          variant="outline"
                          className={cn("text-[10px] h-8", order.status === 'preparing' && "bg-amber-50 border-amber-200 text-amber-600")}
                          onClick={() => handleUpdateOrderStatus(order.id, 'preparing')}
                        >
                          Preparing
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          className={cn("text-[10px] h-8", order.status === 'ready' && "bg-blue-50 border-blue-200 text-blue-600")}
                          onClick={() => handleUpdateOrderStatus(order.id, 'ready')}
                        >
                          Ready
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          className={cn("text-[10px] h-8", order.status === 'delivered' && "bg-green-50 border-green-200 text-green-600")}
                          onClick={() => handleUpdateOrderStatus(order.id, 'delivered')}
                        >
                          Delivered
                        </Button>
                      </div>

                      <Button 
                        size="sm" 
                        variant="outline"
                        className="w-full gap-2 border-gray-200 hover:bg-gray-50"
                        onClick={() => handlePrintInvoice(order)}
                      >
                        <Printer size={16} />
                        Print Bill Invoice
                      </Button>
                    </Card>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Coupon Management */}
        <div className="space-y-4">
          <h2 className="text-lg font-black text-gray-900 uppercase tracking-tight flex items-center gap-2">
            <span className="w-1.5 h-6 bg-amber-500 rounded-full" />
            Manage Coupons (20% OFF)
          </h2>
          
          <Card className="p-4">
            {!isAddingCoupon ? (
              <Button variant="outline" className="w-full gap-2" onClick={() => setIsAddingCoupon(true)}>
                <Plus size={18} />
                Create New Coupon
              </Button>
            ) : (
              <div className="space-y-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Coupon Code (e.g. SAUGAT20)"
                    className="flex-1 px-4 py-2 bg-gray-100 rounded-xl text-sm font-bold uppercase"
                    value={newCouponCode}
                    onChange={(e) => setNewCouponCode(e.target.value.toUpperCase())}
                  />
                  <Button size="sm" onClick={handleAddCoupon}>Save</Button>
                  <Button size="sm" variant="ghost" onClick={() => setIsAddingCoupon(false)}>Cancel</Button>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Select Applicable Products</p>
                    <div className="flex gap-3">
                      <button 
                        onClick={() => setSelectedProductIds(localMenu.map(i => i.id))}
                        className="text-[10px] font-bold text-red-600 uppercase hover:underline"
                      >
                        Select All
                      </button>
                      <button 
                        onClick={() => setSelectedProductIds([])}
                        className="text-[10px] font-bold text-gray-400 uppercase hover:underline"
                      >
                        Clear
                      </button>
                    </div>
                  </div>
                  <div className="max-h-48 overflow-y-auto border border-gray-100 rounded-xl p-2 flex flex-col gap-1">
                    {localMenu.map(item => (
                      <button
                        key={item.id}
                        onClick={() => toggleProductSelection(item.id)}
                        className={cn(
                          "flex items-center justify-between p-2 rounded-lg text-left text-xs font-medium transition-colors",
                          selectedProductIds.includes(item.id) ? "bg-red-50 text-red-600" : "hover:bg-gray-50"
                        )}
                      >
                        <span>{item.name}</span>
                        {selectedProductIds.includes(item.id) && <Check size={14} />}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </Card>

          <div className="grid gap-3">
            {coupons.map(coupon => (
              <div key={coupon.id}>
                <Card className="p-4 flex items-center justify-between border-l-4 border-l-amber-500">
                  <div>
                    <div className="flex items-center gap-2">
                      <Ticket size={16} className="text-amber-500" />
                      <span className="font-black text-gray-900">{coupon.code}</span>
                    </div>
                    <p className="text-[10px] text-gray-500 font-bold uppercase mt-1">
                      Applies to {coupon.applicableProductIds.length} products
                    </p>
                  </div>
                  <Button size="icon" variant="ghost" className="text-red-500" onClick={() => handleDeleteCoupon(coupon.id)}>
                    <Trash2 size={18} />
                  </Button>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Menu Management */}
        <div className="space-y-4">
          <h2 className="text-lg font-black text-gray-900 uppercase tracking-tight flex items-center gap-2">
            <span className="w-1.5 h-6 bg-red-600 rounded-full" />
            Manage Prices
          </h2>
          <div className="grid gap-4">
            {localMenu.map((item) => (
              <div key={item.id}>
                <Card className="p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-black text-gray-900 text-sm">{item.name}</h4>
                    <Badge variant={item.isVeg ? 'veg' : 'non-veg'}>{item.isVeg ? 'Veg' : 'Non-Veg'}</Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {item.price !== undefined ? (
                      <div className="col-span-3">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 block">Price (₹)</label>
                        <input
                          type="number"
                          className="w-full px-3 py-2 bg-gray-50 rounded-lg text-sm font-bold"
                          value={item.price}
                          onChange={(e) => updatePrice(item.id, 'single', e.target.value)}
                        />
                      </div>
                    ) : (
                      <>
                        {item.halfPrice !== undefined && (
                          <div>
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 block">Half (₹)</label>
                            <input
                              type="number"
                              className="w-full px-3 py-2 bg-gray-50 rounded-lg text-sm font-bold"
                              value={item.halfPrice}
                              onChange={(e) => updatePrice(item.id, 'half', e.target.value)}
                            />
                          </div>
                        )}
                        {item.fullPrice !== undefined && (
                          <div>
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 block">Full (₹)</label>
                            <input
                              type="number"
                              className="w-full px-3 py-2 bg-gray-50 rounded-lg text-sm font-bold"
                              value={item.fullPrice}
                              onChange={(e) => updatePrice(item.id, 'full', e.target.value)}
                            />
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>

        <Button size="lg" className="w-full gap-2 shadow-xl" onClick={() => alert('Settings saved! (Mock)')}>
          <Save size={20} />
          Save All Changes
        </Button>
      </div>
    </div>
  </div>
  );
};
