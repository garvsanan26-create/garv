import React, { useState, useEffect, useMemo } from 'react';
import { Phone, ShoppingBag, Trash2, Plus, Minus, ExternalLink, Ticket, X, CheckCircle2, CreditCard, Banknote, QrCode, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../components/Button';
import { Card, Badge } from '../components/Card';
import { CartItem, Coupon } from '../types';
import { restaurantInfo } from '../data/menu';
import { db, auth } from '../firebase';
import { collection, getDocs, query, where, addDoc } from 'firebase/firestore';
import { cn } from '../lib/utils';
import { getRecommendations } from '../lib/recommendations';
import { Language, useTranslation } from '../lib/i18n';

interface OrderDashboardProps {
  cart: CartItem[];
  onUpdateQuantity: (id: string, size: 'half' | 'full' | 'single', delta: number) => void;
  onRemoveItem: (id: string, size: 'half' | 'full' | 'single') => void;
  onCall: () => void;
  onOrderZomato: () => void;
  onOrderConfirmed: (orderData: any) => void;
  orderHistory?: any[];
  language: Language;
}

export const OrderDashboard = ({ 
  cart, 
  onUpdateQuantity, 
  onRemoveItem, 
  onCall, 
  onOrderZomato,
  onOrderConfirmed,
  orderHistory = [],
  language
}: OrderDashboardProps) => {
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [couponError, setCouponError] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'paytm'>('cash');
  const [showQR, setShowQR] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<any | null>(null);

  const t = useTranslation(language);
  const recommendations = useMemo(() => getRecommendations(cart, orderHistory), [cart, orderHistory]);

  const handleApplyCoupon = async () => {
    if (!couponCode) return;
    
    try {
      const q = query(collection(db, 'coupons'), where('code', '==', couponCode.toUpperCase()), where('isActive', '==', true));
      const querySnapshot = await getDocs(q);
      
      if (querySnapshot.empty) {
        setCouponError('Invalid or expired coupon code');
        setAppliedCoupon(null);
      } else {
        const couponData = { id: querySnapshot.docs[0].id, ...querySnapshot.docs[0].data() } as Coupon;
        
        // Check if any item in cart is eligible
        const hasEligibleItems = cart.some(item => couponData.applicableProductIds.includes(item.id));
        
        if (!hasEligibleItems) {
          setCouponError('This coupon is not applicable to any items in your cart');
          setAppliedCoupon(null);
        } else {
          setAppliedCoupon(couponData);
          setCouponError('');
        }
      }
    } catch (error) {
      console.error("Error applying coupon: ", error);
      setCouponError('Error applying coupon');
    }
  };

  const calculateDiscount = () => {
    if (!appliedCoupon) return 0;
    
    return cart.reduce((sum, item) => {
      if (appliedCoupon.applicableProductIds.includes(item.id)) {
        const price = item.selectedSize === 'half' ? item.halfPrice : item.selectedSize === 'full' ? item.fullPrice : item.price;
        return sum + (price || 0) * item.quantity * (appliedCoupon.discountPercent / 100);
      }
      return sum;
    }, 0);
  };

  const subtotal = cart.reduce((sum, item) => {
    const price = item.selectedSize === 'half' ? item.halfPrice : item.selectedSize === 'full' ? item.fullPrice : item.price;
    return sum + (price || 0) * item.quantity;
  }, 0);

  const discount = calculateDiscount();
  const total = subtotal - discount;

  const handleRecordOrder = async (method: 'call' | 'zomato', nextAction?: (order?: any) => void) => {
    try {
      const orderData = {
        userId: auth.currentUser?.uid || 'anonymous',
        items: cart.map(item => ({
          id: item.id,
          name: item.name,
          quantity: item.quantity,
          size: item.selectedSize,
          price: item.selectedSize === 'half' ? item.halfPrice : item.selectedSize === 'full' ? item.fullPrice : item.price
        })),
        subtotal,
        discount,
        total,
        method,
        paymentMethod,
        timestamp: new Date().toISOString(),
        status: 'pending'
      };
      const docRef = await addDoc(collection(db, 'orders'), orderData);
      const fullOrder = { id: docRef.id, ...orderData };
      setConfirmedOrder(fullOrder);
      onOrderConfirmed(fullOrder);
      
      // For iOS/Android reliability, we trigger the external action 
      // after a very short delay to allow the state transition to begin
      if (nextAction) {
        setTimeout(() => {
          nextAction(fullOrder);
        }, 300);
      }
    } catch (error: any) {
      console.error("Error recording order:", error);
      if (error.message.includes('permission-denied')) {
        alert("Please login first to place an order!");
      } else {
        alert("Failed to place order. Please try again.");
      }
    }
  };

  const handleWhatsAppOrder = (order?: any) => {
    const targetOrder = order || confirmedOrder;
    if (!targetOrder) return;
    
    const itemsText = targetOrder.items.map((item: any) => 
      `• ${item.quantity}x ${item.name} (${item.size}) - ₹${item.price * item.quantity}`
    ).join('\n');
    
    const message = `*NEW ORDER - SAUGAT FOOD HUB*\n` +
      `--------------------------\n` +
      `*Order ID:* #${targetOrder.id.slice(-6).toUpperCase()}\n` +
      `*Date:* ${new Date(targetOrder.timestamp).toLocaleString()}\n` +
      `--------------------------\n` +
      `*Items:*\n${itemsText}\n` +
      `--------------------------\n` +
      `*Subtotal:* ₹${targetOrder.subtotal}\n` +
      `*Discount:* ₹${targetOrder.discount}\n` +
      `*Total Amount:* ₹${targetOrder.total}\n` +
      `--------------------------\n` +
      `*Payment:* ${targetOrder.paymentMethod.toUpperCase()}\n` +
      `*Customer:* ${auth.currentUser?.displayName || 'Guest'}\n\n` +
      `_Please confirm my order and let me know the estimated time!_`;
      
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${restaurantInfo.phone.replace(/\+/g, '').replace(/ /g, '')}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  if (confirmedOrder) {
    const steps = [
      { key: 'order_placed', icon: ShoppingBag, color: 'text-blue-500' },
      { key: 'kitchen_preparing', icon: CheckCircle2, color: 'text-amber-500' },
      { key: 'quality_check', icon: CheckCircle2, color: 'text-purple-500' },
      { key: 'ready', icon: CheckCircle2, color: 'text-green-500' }
    ];

    return (
      <div className="p-6 pb-32">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-6"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="text-green-600" size={40} />
          </div>
          <div>
            <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">ORDER CONFIRMED!</h2>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Order #{confirmedOrder.id.slice(-6).toUpperCase()}</p>
          </div>

          {/* Progress Tracker (Idea 2) */}
          <div className="py-8 relative">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-100 -translate-y-1/2" />
            <div className="flex justify-between relative z-10">
              {steps.map((step, idx) => (
                <div key={step.key} className="flex flex-col items-center gap-2">
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center border-4 border-white shadow-sm",
                    idx === 0 ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-400"
                  )}>
                    <step.icon size={14} />
                  </div>
                  <span className="text-[8px] font-black uppercase tracking-tighter text-gray-400 w-12 text-center leading-tight">
                    {t(step.key as any)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <Card className="p-6 bg-gray-50 border-none shadow-none text-left">
            <h3 className="text-xs font-black text-gray-900 uppercase tracking-widest mb-4">Summary</h3>
            <div className="space-y-2">
              {confirmedOrder.items.map((item: any, idx: number) => (
                <div key={idx} className="flex justify-between text-sm font-medium">
                  <span className="text-gray-600">{item.quantity}x {item.name}</span>
                  <span className="text-gray-900">₹{item.price}</span>
                </div>
              ))}
              <div className="pt-4 border-t border-gray-200 flex justify-between font-black text-lg">
                <span>Total</span>
                <span className="text-red-600">₹{confirmedOrder.total}</span>
              </div>
            </div>
          </Card>

          <div className="space-y-3">
            <Button className="w-full h-14 gap-2 bg-green-600 hover:bg-green-700" onClick={handleWhatsAppOrder}>
              <Phone size={20} />
              {t('whatsapp_order')}
            </Button>
            <Button variant="outline" className="w-full h-14" onClick={() => window.location.reload()}>
              Back to Home
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 pb-32 px-6 pt-6">
      <h1 className="text-2xl font-black text-gray-900 mb-2 tracking-tight">{t('cart')}</h1>
      
      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <ShoppingBag className="text-gray-300" size={32} />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">Your cart is empty</h3>
          <p className="text-sm text-gray-500 max-w-[200px]">Add some delicious food from our menu to start ordering!</p>
        </div>
      ) : (
        <>
          <div className="grid gap-4">
            <AnimatePresence mode="popLayout">
              {cart.map((item) => (
                <motion.div
                  key={`${item.id}-${item.selectedSize}`}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <Card className="p-4 flex items-center gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-black text-gray-900 text-sm">{item.name}</h4>
                        {appliedCoupon?.applicableProductIds.includes(item.id) && (
                          <Badge variant="accent" className="text-[8px] py-0 px-1">20% OFF</Badge>
                        )}
                      </div>
                      <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest mb-2">
                        {item.selectedSize} • ₹{item.selectedSize === 'half' ? item.halfPrice : item.selectedSize === 'full' ? item.fullPrice : item.price}
                      </p>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.selectedSize, -1)}
                          className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="font-black text-sm w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.selectedSize, 1)}
                          className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-gray-900 mb-2">
                        ₹{(item.selectedSize === 'half' ? item.halfPrice : item.selectedSize === 'full' ? item.fullPrice : item.price || 0) * item.quantity}
                      </p>
                      <button
                        onClick={() => onRemoveItem(item.id, item.selectedSize)}
                        className="text-gray-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Recommendations in Cart */}
          {recommendations.length > 0 && (
            <div className="mt-8">
              <h3 className="text-xs font-black text-gray-900 uppercase tracking-widest ml-1 mb-3">Perfect Pairings</h3>
              <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                {recommendations.map(({ item, reason }) => (
                  <motion.div key={item.id} className="flex-shrink-0 w-48">
                    <Card className="p-3 bg-gray-50 border-none shadow-none">
                      <div className="flex flex-col gap-2">
                        <div className="w-full aspect-video rounded-xl overflow-hidden">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <h4 className="text-[10px] font-black text-gray-900 truncate">{item.name}</h4>
                        <p className="text-[8px] font-bold text-red-600 uppercase">{reason}</p>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="h-7 text-[10px] w-full"
                          onClick={() => {
                            const size = item.price !== undefined ? 'single' : 'half';
                            // Note: We need to pass this up to App.tsx, but for now we'll just show the button
                            // In a real app, we'd use a context or a more robust state management
                            window.dispatchEvent(new CustomEvent('add-to-cart', { detail: { item, size } }));
                          }}
                        >
                          Add ₹{item.price || item.halfPrice}
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Coupon Section */}
          <div className="mt-4">
            {!appliedCoupon ? (
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Ticket className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <input
                    type="text"
                    placeholder="Enter Coupon Code"
                    className="w-full pl-10 pr-4 py-2 bg-white border border-gray-100 rounded-xl text-xs font-bold uppercase"
                    value={couponCode}
                    onChange={(e) => {
                      setCouponCode(e.target.value.toUpperCase());
                      setCouponError('');
                    }}
                  />
                </div>
                <Button size="sm" onClick={handleApplyCoupon}>Apply</Button>
              </div>
            ) : (
              <div className="bg-green-50 border border-green-100 p-3 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-green-600" />
                  <span className="text-xs font-black text-green-800 uppercase">{appliedCoupon.code} APPLIED</span>
                </div>
                <button 
                  onClick={() => {
                    setAppliedCoupon(null);
                    setCouponCode('');
                  }} 
                  className="text-green-600 hover:text-green-800 p-1"
                >
                  <X size={16} />
                </button>
              </div>
            )}
            {couponError && <p className="text-[10px] text-red-600 font-bold mt-1 ml-2">{couponError}</p>}
          </div>

          {/* Payment Method Section */}
          <div className="mt-6 space-y-3">
            <h3 className="text-xs font-black text-gray-900 uppercase tracking-widest ml-1">Payment Method</h3>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => {
                  setPaymentMethod('cash');
                  setShowQR(false);
                }}
                className={cn(
                  "p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2",
                  paymentMethod === 'cash' 
                    ? "border-red-600 bg-red-50 text-red-600" 
                    : "border-gray-100 bg-white text-gray-400 hover:border-gray-200"
                )}
              >
                <Banknote size={24} />
                <span className="text-[10px] font-black uppercase">Pay via Cash</span>
              </button>
              <button
                onClick={() => {
                  setPaymentMethod('paytm');
                  setShowQR(true);
                }}
                className={cn(
                  "p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2",
                  paymentMethod === 'paytm' 
                    ? "border-blue-600 bg-blue-50 text-blue-600" 
                    : "border-gray-100 bg-white text-gray-400 hover:border-gray-200"
                )}
              >
                <div className="flex items-center gap-1">
                  <CreditCard size={24} />
                </div>
                <span className="text-[10px] font-black uppercase">Pay via Paytm</span>
              </button>
            </div>

            <AnimatePresence>
              {showQR && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <Card className="p-6 border-blue-100 bg-gradient-to-b from-blue-50 to-white flex flex-col items-center text-center">
                    <div className="w-full max-w-[200px] aspect-square bg-white rounded-2xl p-4 shadow-sm mb-4 border border-blue-100 relative group">
                      <img 
                        src="https://picsum.photos/seed/paytm-qr/400/400" 
                        alt="Paytm QR Code" 
                        className="w-full h-full object-contain opacity-20 grayscale"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                        <QrCode size={48} className="text-blue-600 mb-2" />
                        <p className="text-[10px] font-black text-blue-900 leading-tight">SCAN TO PAY<br/>₹{total}</p>
                      </div>
                    </div>
                    <div className="space-y-1 mb-4">
                      <p className="text-xs font-black text-gray-900 uppercase">SAUGAT FAST FOOD</p>
                      <div className="flex items-center justify-center gap-2">
                        <p className="text-[10px] font-bold text-blue-600">UPI ID: paytm.s1n5x5d@pty</p>
                        <button 
                          onClick={() => {
                            navigator.clipboard.writeText('paytm.s1n5x5d@pty');
                            alert('UPI ID copied!');
                          }}
                          className="text-[10px] text-gray-400 hover:text-blue-600 font-bold uppercase underline"
                        >
                          Copy
                        </button>
                      </div>
                    </div>
                    
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full border-blue-200 text-blue-600 hover:bg-blue-50 gap-2 mb-4"
                      onClick={() => {
                        const upiUrl = `upi://pay?pa=paytm.s1n5x5d@pty&pn=Saugat%20Fast%20Food&am=${total}&cu=INR`;
                        window.location.href = upiUrl;
                      }}
                    >
                      <CreditCard size={16} />
                      Open UPI App to Pay
                    </Button>

                    <div className="p-2 bg-blue-600 text-white rounded-lg text-[10px] font-black uppercase tracking-widest w-full">
                      Paytm Accepted Here
                    </div>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Card className="p-6 bg-gray-900 text-white mt-4">
            <div className="space-y-2 mb-6">
              <div className="flex justify-between items-center text-gray-400">
                <span className="text-xs font-bold uppercase tracking-widest">Subtotal</span>
                <span className="text-sm font-black">₹{subtotal}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between items-center text-green-400">
                  <span className="text-xs font-bold uppercase tracking-widest">Discount (20% OFF)</span>
                  <span className="text-sm font-black">-₹{discount}</span>
                </div>
              )}
              <div className="flex justify-between items-center pt-2 border-t border-gray-800">
                <span className="text-sm font-bold text-white uppercase tracking-widest">Total Amount</span>
                <span className="text-2xl font-black">₹{total}</span>
              </div>
            </div>
            <div className="grid gap-3">
              {!auth.currentUser ? (
                <div className="p-4 bg-amber-50 border border-amber-100 rounded-2xl text-center mb-2">
                  <p className="text-xs font-bold text-amber-700 mb-2 uppercase tracking-tight">Login Required to Order</p>
                  <p className="text-[10px] text-amber-600 mb-3">Please sign in using the login button at the top of the page.</p>
                </div>
              ) : (
                <>
                  <Button size="lg" variant="accent" className="w-full gap-2 bg-green-600 hover:bg-green-700 border-none" onClick={() => handleRecordOrder('call', (order) => handleWhatsAppOrder(order))}>
                    <MessageSquare size={20} />
                    Confirm on WhatsApp
                  </Button>
                  <div className="grid grid-cols-2 gap-3">
                    <Button size="lg" variant="outline" className="w-full gap-2" onClick={() => handleRecordOrder('call', onCall)}>
                      <Phone size={18} />
                      Call Now
                    </Button>
                    <Button size="lg" variant="outline" className="w-full gap-2 border-red-100 text-red-600" onClick={() => handleRecordOrder('zomato', onOrderZomato)}>
                      <ExternalLink size={18} />
                      Zomato
                    </Button>
                  </div>
                </>
              )}
            </div>
            <p className="text-[10px] text-center mt-4 text-gray-500 font-medium uppercase tracking-tighter">
              * Delivery charges may apply based on distance
            </p>
          </Card>
        </>
      )}
    </div>
  );
};
