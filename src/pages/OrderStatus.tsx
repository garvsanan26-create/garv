import React, { useEffect, useState } from 'react';
import { CheckCircle2, ShoppingBag, Clock, Phone, MapPin, XCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { restaurantInfo } from '../data/menu';
import { db } from '../firebase';
import { doc, onSnapshot } from 'firebase/firestore';
import { cn } from '../lib/utils';

interface OrderStatusProps {
  lastOrder: any | null;
  onReorder: () => void;
  onClearOrder: () => void;
}

export const OrderStatus = ({ lastOrder, onReorder, onClearOrder }: OrderStatusProps) => {
  const [currentOrder, setCurrentOrder] = useState<any | null>(lastOrder);

  useEffect(() => {
    if (!lastOrder?.id) {
      setCurrentOrder(null);
      return;
    }
    const unsubscribe = onSnapshot(doc(db, 'orders', lastOrder.id), (doc) => {
      if (doc.exists()) {
        setCurrentOrder({ id: doc.id, ...doc.data() });
      }
    });
    return () => unsubscribe();
  }, [lastOrder?.id]);

  if (!currentOrder) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
          <ShoppingBag className="text-gray-300" size={32} />
        </div>
        <h3 className="text-xl font-black text-gray-900 mb-2 uppercase tracking-tight">No Recent Orders</h3>
        <p className="text-sm text-gray-500 max-w-[240px] font-medium">
          You haven't placed any orders yet. Head over to the menu to start ordering!
        </p>
        <Button className="mt-8 px-8" onClick={onReorder}>
          View Menu
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 pb-32 px-6 pt-6">
      <div className="text-center space-y-2 mb-4">
        <div className={cn(
          "inline-flex items-center justify-center w-16 h-16 rounded-full mb-2",
          currentOrder.status === 'rejected' ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"
        )}>
          {currentOrder.status === 'rejected' ? <XCircle size={32} /> : <CheckCircle2 size={32} />}
        </div>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight uppercase">
          {currentOrder.status === 'rejected' ? 'Order Rejected' : 'Order Confirmed!'}
        </h1>
        <p className="text-sm text-gray-500 font-medium">
          {currentOrder.status === 'rejected' 
            ? "We're sorry, the restaurant cannot fulfill this order right now."
            : <>Thank you for ordering from <span className="text-red-600 font-bold">Saugat Food Hub</span></>
          }
        </p>
      </div>

      <Card className={cn(
        "p-6 border-l-4",
        currentOrder.status === 'rejected' ? "border-l-red-600" : "border-l-green-600"
      )}>
        <div className="flex justify-between items-start mb-6 pb-4 border-b border-gray-100">
          <div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Order ID</p>
            <p className="text-sm font-black text-gray-900 uppercase">#{currentOrder.id?.slice(-6) || 'PENDING'}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</p>
            <div className={cn(
              "flex items-center gap-1 font-bold text-xs uppercase",
              currentOrder.status === 'rejected' ? "text-red-600" : 
              currentOrder.status === 'accepted' ? "text-green-600" : "text-amber-600"
            )}>
              <Clock size={12} />
              {currentOrder.status || 'Pending'}
            </div>
          </div>
        </div>

        <div className="space-y-4 mb-6">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Items Ordered</p>
          <div className="space-y-2">
            {currentOrder.items.map((item: any, idx: number) => (
              <div key={idx} className="flex justify-between items-center text-sm">
                <span className="font-bold text-gray-700">
                  {item.quantity}x <span className="text-gray-900">{item.name}</span>
                  <span className="text-[10px] text-gray-400 ml-2 uppercase">({item.size})</span>
                </span>
                <span className="font-black text-gray-900">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
          <span className="text-sm font-black text-gray-900 uppercase">Total Amount</span>
          <span className="text-xl font-black text-red-600">₹{currentOrder.total}</span>
        </div>
      </Card>

      <div className="grid gap-4">
        <div className="p-4 bg-gray-50 rounded-2xl flex items-center gap-4">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-gray-400 shadow-sm">
            <Phone size={20} />
          </div>
          <div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Need Help?</p>
            <p className="text-sm font-bold text-gray-900">{restaurantInfo.phone}</p>
          </div>
        </div>
        <div className="p-4 bg-gray-50 rounded-2xl flex items-center gap-4">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-gray-400 shadow-sm">
            <MapPin size={20} />
          </div>
          <div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Pickup Address</p>
            <p className="text-[10px] font-bold text-gray-900 leading-tight">{restaurantInfo.address}</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4">
        <Button variant="outline" className="w-full mt-4" onClick={onReorder}>
          Order More Food
        </Button>
        <Button 
          variant="ghost" 
          className="w-full text-gray-400 hover:text-red-600 text-[10px] font-bold uppercase tracking-widest" 
          onClick={onClearOrder}
        >
          Clear Order History
        </Button>
      </div>
    </div>
  );
};
