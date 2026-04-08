import React, { useEffect, useState } from 'react';
import { messaging, requestNotificationPermission, onMessageListener } from '../firebase';
import { doc, updateDoc, arrayUnion, setDoc, getDoc } from 'firebase/firestore';
import { db, auth } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { Bell, BellOff, X } from 'lucide-react';
import { Button } from './Button';
import { motion, AnimatePresence } from 'motion/react';

export const PushNotificationManager = () => {
  const [isTokenSaved, setIsTokenSaved] = useState(false);
  const [notification, setNotification] = useState<{ title: string; body: string } | null>(null);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // Check if user already has tokens
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        if (!userDoc.exists() || !userDoc.data().fcmTokens?.length) {
          setShowPrompt(true);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    onMessageListener().then((payload: any) => {
      setNotification({
        title: payload?.notification?.title || 'New Notification',
        body: payload?.notification?.body || 'You have a new update from Saugat Food Hub!'
      });
      
      // Auto hide notification after 5 seconds
      setTimeout(() => setNotification(null), 5000);
    });
  }, []);

  const handleEnableNotifications = async () => {
    const token = await requestNotificationPermission();
    if (token && auth.currentUser) {
      const userRef = doc(db, 'users', auth.currentUser.uid);
      const userDoc = await getDoc(userRef);
      
      if (userDoc.exists()) {
        await updateDoc(userRef, {
          fcmTokens: arrayUnion(token),
          updatedAt: new Date().toISOString()
        });
      } else {
        await setDoc(userRef, {
          uid: auth.currentUser.uid,
          email: auth.currentUser.email,
          fcmTokens: [token],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        });
      }
      
      setIsTokenSaved(true);
      setShowPrompt(false);
    }
  };

  return (
    <>
      {/* In-app Notification Toast */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-20 left-6 right-6 z-[60] bg-gray-900 text-white p-4 rounded-2xl shadow-2xl border border-gray-800 flex items-start gap-4"
          >
            <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center flex-shrink-0">
              <Bell className="text-white" size={20} />
            </div>
            <div className="flex-1">
              <h4 className="font-black text-sm">{notification.title}</h4>
              <p className="text-xs text-gray-400 mt-1 leading-tight">{notification.body}</p>
            </div>
            <button onClick={() => setNotification(null)} className="text-gray-500 hover:text-white">
              <X size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Permission Prompt */}
      <AnimatePresence>
        {showPrompt && !isTokenSaved && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-24 left-6 right-6 z-[60] bg-white p-6 rounded-[32px] shadow-2xl border border-red-50 flex flex-col gap-4"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Bell className="text-red-600" size={24} />
              </div>
              <div>
                <h3 className="font-black text-gray-900 text-base">Enable Notifications?</h3>
                <p className="text-xs text-gray-500 font-medium">Get updates on your orders and special offers!</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button className="flex-1" onClick={handleEnableNotifications}>Enable</Button>
              <Button variant="ghost" className="flex-1" onClick={() => setShowPrompt(false)}>Later</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
