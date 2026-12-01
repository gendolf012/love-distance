self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));

// Нажатие на уведомление об объятии: открываем приложение с полноэкранным объятием
// (там есть кнопка «Обнять в ответ»).
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  const target=(e.notification.data&&e.notification.data.url)||"./?hug=1";
  e.waitUntil((async()=>{
    const list=await self.clients.matchAll({type:"window",includeUncontrolled:true});
    for(const c of list){
      if("focus" in c){
        await c.focus();
        c.postMessage({type:"open-hug"});
        return;
      }
    }
    await self.clients.openWindow(target);
  })());
});
