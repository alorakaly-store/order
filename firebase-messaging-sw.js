importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:"AIzaSyCOi4bec8RSVSkTbHq6Syxs10yyUIJ0hF4",authDomain:"alorakaly-store-f5bce.firebaseapp.com",projectId:"alorakaly-store-f5bce",storageBucket:"alorakaly-store-f5bce.firebasestorage.app",messagingSenderId:"1096972646312",appId:"1:1096972646312:web:38646b990724ba22c5cf9d"});
const messaging=firebase.messaging();
messaging.onBackgroundMessage((payload)=>{const n=payload.notification||{};const d=payload.data||{};self.registration.showNotification(n.title||d.title||'alorakaly store',{body:n.body||d.body||'',icon:'icon-192.png',badge:'icon-192.png',data:{url:d.url||'./'}});});
self.addEventListener('notificationclick',(event)=>{event.notification.close();const url=(event.notification.data&&event.notification.data.url)||'./';event.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then((list)=>{for(const c of list){if('focus' in c){c.navigate(url);return c.focus();}}return clients.openWindow(url);}));});
