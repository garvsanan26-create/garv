importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js');

// This is required to handle background messages
firebase.initializeApp({
  apiKey: "AIzaSyCO2ihD5zMV9rWRynMiQ1QkS3rlDMbK30c",
  authDomain: "gen-lang-client-0872522625.firebaseapp.com",
  projectId: "gen-lang-client-0872522625",
  storageBucket: "gen-lang-client-0872522625.firebasestorage.app",
  messagingSenderId: "377305195762",
  appId: "1:377305195762:web:005de2f5d7c284524bdc6b"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('[firebase-messaging-sw.js] Received background message ', payload);
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/logo192.png'
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
